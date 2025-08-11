import axios from "axios";

const postOrder = (formatedData) => {
  return axios
    .post("http://localhost:5000/orders/post-order", formatedData)
    .then((res) => {
      console.log(res.data);
      return res.data;
    })
    .catch((err) => {
      console.log("error in post data", err.message);
      const errorMsg = err.response?.data?.error || "Unknown error occurred";
      return { error: errorMsg };
    });
};

const getOrders = async () => {
  try {
    const orderData = await axios.get("http://localhost:5000/orders/get-order");
    if (orderData.data) {
      return orderData?.data?.data || [];
    }
  } catch (error) {
    console.error("Error fetching orders:", error.message);
  }
};

const putOrder = (formatedData) => {
  return axios
    .put("http://localhost:5000/orders/put-order", formatedData)
    .then((res) => {
      console.log(res.data);
      return res.data;
    })
    .catch((err) => {
      console.log(err.message);
      const errorMsg = err.response?.data?.error || "Unknown error occurred";
      return { error: errorMsg };
    });
};

const deleteOrder = async (del) => {
  try {
    const res = await axios.delete(
      "http://localhost:5000/orders/delete-order",
      { data: del }
    );
    console.log(res.data);
    return res.data.message;
  } catch (err) {
    console.log(err.message);
    const errorMsg = err.response?.data?.error || "Unknown error occurred";
    return { error: errorMsg };
  }
};

export { deleteOrder, getOrders, postOrder, putOrder };
