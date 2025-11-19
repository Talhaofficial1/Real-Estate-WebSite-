import React from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");

    const formData = new FormData(event.target);
    formData.append("access_key", "2e65206c-f830-4553-8d04-5f1f55ea7e05");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted Successfully");
      event.target.reset();
    } else {
      toast.error(data.message);
      setResult("");
    }
  };

  return (
    <div className="w-full overflow-x-hidden">
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        id="Contact"
        className="w-full flex justify-center items-center py-16 px-4 bg-white overflow-hidden"
      >
        <div className="w-full max-w-3xl bg-white shadow-md rounded-xl p-6 md:p-10 overflow-hidden">

          <h2 className="text-black text-center text-3xl md:text-4xl font-semibold mb-2">
            Contact <span className="font-normal underline underline-offset-4">With Us</span>
          </h2>

          <p className="text-center text-gray-500 mb-12 max-w-[20rem] mx-auto">
            Real Stories from Those Who Found Home with Us
          </p>

          <form onSubmit={onSubmit} className="w-full">

            <div className="w-full md:flex md:space-x-6">

              <div className="w-full md:w-1/2 text-left">
                Your Name
                <input
                  className="text-black w-full border border-gray-300 rounded-lg py-3 px-4 mt-2"
                  type="text"
                  name="Name"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="w-full md:w-1/2 text-left md:pl-4 mt-6 md:mt-0">
                Your Email
                <input
                  className="text-black w-full border border-gray-300 rounded-lg py-3 px-4 mt-2"
                  type="email"
                  name="Email"
                  placeholder="Your Email"
                  required
                />
              </div>

            </div>

            <div className="my-6 text-left">
              Message
              <textarea
                className="text-black w-full border border-gray-300 rounded-lg py-3 px-4 mt-2 h-48 resize-none"
                name="Message"
                placeholder="Message"
                required
              ></textarea>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="text-black bg-blue-600 text-white py-2 px-8 rounded-lg hover:bg-blue-700"
              >
                {result ? result : "Send Message"}
              </button>
            </div>

          </form>

        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
