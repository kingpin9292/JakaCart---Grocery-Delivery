import Stripe from "stripe";
import { prisma } from "../config/prisma.js";
import { inngest } from "../inngest/index.js";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const endpointSecret = process.env.STRIPE_WEBHOOKS_SECRET;
export const stripeWebhook = async (request, response) => {
    let event;
    if (endpointSecret) {
        //Get the signature sent by stipe
        const signature = request.headers["strip-signature"];
        try {
            event = stripe.webhooks.constructEvent(request.body, signature, endpointSecret);
        }
        catch (error) {
            console.log(`Webhooks signature verification failed.`, error.message);
            return response.sendStatus(400);
        }
        //Handle the event
        switch (event.type) {
            case "payment_intent.succeeded":
                const paymentIntent = event.data.object;
                const paymentIntentId = paymentIntent.id;
                //getting session metadata
                const session = await stripe.checkout.sessions.list({
                    payment_intent: paymentIntentId,
                });
                const { orderId } = session.data[0].metadata;
                //Mark payment as paid
                const paidOrder = await prisma.order.update({
                    where: { id: orderId },
                    data: { isPaid: true },
                });
                //Decrease stock of products
                const orderItems = Array.isArray(paidOrder.items) ? paidOrder.items : [];
                for (const item of orderItems) {
                    await prisma.product.update({
                        where: { id: item.product },
                        data: { stock: { decrement: item.quantity } },
                    });
                }
                if (orderItems) {
                    await inngest.send({ name: "order/placed", data: { orderId } });
                }
                //Send stock update events for each product in the order
                for (const item of orderItems) {
                    await inngest.send({ name: "inventory/stock.updated", data: { productId: item.product } });
                }
                break;
            case "payment_intent.canceled":
            case "payment_intent.payment_failed":
                {
                    const paymentIntentFailure = event.data.object;
                    const paymentIntentIdFailureId = paymentIntentFailure.id;
                    //getting session metadata
                    const sessionFailure = await stripe.checkout.sessions.list({
                        payment_intent: paymentIntentIdFailureId,
                    });
                    const failedOrderId = sessionFailure.data[0].metadata.orderId;
                    await prisma.order.delete({ where: { id: failedOrderId } });
                }
                break;
            default:
                console.log(`Unhandled event type ${event.type}`);
        }
        // Return a 200 response to acknowledge receipt of the event
        response.json({ received: true });
    }
};
