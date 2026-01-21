const Payment = () => {
    const payNow = async () => {
        const res = await fetch("https://payment-2-lnr9.onrender.com/create-order", {
            method: "POST",
        });

        const order = await res.json();

        console.log("ORDER FROM BACKEND:", order);

        const options = {
            key: order.key_id, // Key ID from backend
            amount: order.amount,
            currency: order.currency,
            name: "Test Payment",
            description: "Learning Payment",
            order_id: order.id,
            handler: function (response) {
                alert("Payment Successful");
                console.log("PAYMENT RESPONSE:", response);
            },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    return (
        <div className="h-screen flex items-center justify-center">
            <button
                type="button"
                onClick={payNow}
                className="bg-green-600 text-white px-6 py-3 rounded-lg"
            >
                Pay Now
            </button>
        </div>
    );
};

export default Payment;
