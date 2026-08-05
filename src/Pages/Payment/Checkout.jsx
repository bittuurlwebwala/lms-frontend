import { useEffect } from "react";
import toast from "react-hot-toast";
import { BiRupee } from "react-icons/bi";
import { BsShieldCheck, BsCheckCircleFill } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import HomeLayout from "../../Layouts/HomeLayout";
import { getUserData } from "../../Redux/Slices/AuthSlice";
import {
  getRazorPayId,
  purchaseCourseBundle,
  verifyUserPayment,
} from "../../Redux/Slices/RazorpaySlice";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();

  const razorpayKey = useSelector((s) => s?.razorpay?.key);
  const orderId = useSelector((s) => s?.razorpay?.order_id);

  const coursePrice = Number(state?.price || 199);
  const amountInPaise = Math.round(coursePrice * 100);

  const paymentDetails = {
    razorpay_payment_id: "",
    razorpay_order_id: "",
    razorpay_signature: "",
  };

  async function handleSubscription(e) {
    e.preventDefault();

    if (!razorpayKey || !orderId) {
      toast.error("Payment gateway loading... please wait a moment or click Refresh");
      return;
    }

    if (!window.Razorpay) {
      toast.error("Razorpay SDK failed to load. Please check internet connection.");
      return;
    }

    const options = {
      key: razorpayKey,
      amount: amountInPaise,
      currency: "INR",
      order_id: orderId,
      name: "LMS EDU Learning",
      description: `Enrollment for ${state?.title || "Course"}`,
      theme: {
        color: "#EAB308",
      },

      handler: async function (response) {
        paymentDetails.razorpay_payment_id = response.razorpay_payment_id;
        paymentDetails.razorpay_signature = response.razorpay_signature;
        paymentDetails.razorpay_order_id = response.razorpay_order_id;

        toast.success("Payment processed successfully!");

        const res = await dispatch(verifyUserPayment(paymentDetails));
        if (res?.payload?.success) {
          await dispatch(getUserData());
          navigate("/checkout/success");
        } else {
          navigate("/checkout/fail");
        }
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  }

  async function load() {
    await dispatch(getRazorPayId());
    await dispatch(purchaseCourseBundle(amountInPaise));
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <HomeLayout>
      <div className="min-h-[90vh] py-12 px-4 flex items-center justify-center bg-gray-950 text-white">
        <form
          onSubmit={handleSubscription}
          className="w-full max-w-md bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl overflow-hidden flex flex-col justify-between"
        >
          {/* Top Header */}
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 p-6 text-center text-gray-950 font-black">
            <h1 className="text-2xl uppercase tracking-wider">Checkout & Enroll</h1>
            <p className="text-xs font-bold text-gray-900/80 mt-1">Unlock instant access to course content</p>
          </div>

          <div className="p-8 space-y-6">
            {/* Course Summary */}
            <div className="bg-gray-800/40 p-4 rounded-2xl border border-gray-800 flex items-center gap-4">
              {state?.image || state?.thumbnail?.secure_url ? (
                <img
                  src={state?.image || state?.thumbnail?.secure_url}
                  alt={state?.title}
                  className="w-16 h-16 rounded-xl object-cover border border-gray-700 shrink-0"
                />
              ) : null}
              <div className="min-w-0">
                <p className="text-xs text-yellow-400 font-bold uppercase tracking-widest">Selected Course</p>
                <h2 className="text-base font-bold text-white truncate">{state?.title || "Course Pass"}</h2>
                <p className="text-xs text-gray-400 font-medium">Lifetime Full Access</p>
              </div>
            </div>

            {/* Price Banner */}
            <div className="text-center bg-gray-800/60 p-6 rounded-2xl border border-yellow-500/20 space-y-1">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Total Price</span>
              <div className="flex items-center justify-center text-4xl font-black text-yellow-400">
                <BiRupee size={36} />
                <span>{coursePrice}</span>
              </div>
              <p className="text-xs text-gray-400 font-medium pt-1">One-time payment in INR (₹)</p>
            </div>

            {/* Guarantees */}
            <div className="space-y-2 text-xs text-gray-300 font-medium">
              <p className="flex items-center gap-2">
                <BsCheckCircleFill className="text-emerald-400 shrink-0" /> Full access to all lectures & materials
              </p>
              <p className="flex items-center gap-2">
                <BsCheckCircleFill className="text-emerald-400 shrink-0" /> 100% money-back guarantee policy
              </p>
              <p className="flex items-center gap-2 text-gray-400">
                <BsShieldCheck className="text-yellow-400 shrink-0" /> Encrypted & secure payment via Razorpay
              </p>
            </div>
          </div>

          {/* Pay Button */}
          <div className="p-8 pt-0">
            <button
              type="submit"
              className="w-full py-4 rounded-xl font-black text-lg uppercase tracking-wider bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-gray-950 transition-all shadow-[0_0_25px_rgba(234,179,8,0.4)] active:scale-95 flex items-center justify-center gap-2"
            >
              Buy Now — ₹{coursePrice}
            </button>
          </div>
        </form>
      </div>
    </HomeLayout>
  );
}

export default Checkout;
