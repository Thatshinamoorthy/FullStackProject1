import { TextField, Button } from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import { useState } from "react";
import Alert from "@mui/material/Alert";

const Form = ({
  orderData,
  setOrderData,
  isEdit,
  setIsEdit,
  formValidation,
  formError,
  postOrder,
  putOrder,
  fetchOrders,
}) => {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const getFormatedData = () => {
    return {
      orderNumber: orderData?.id?.trim() || "",
      customer: {
        name: orderData?.name?.trim() || "",
        email: orderData?.email?.trim() || "",
        phone: orderData?.phone?.trim() || "",
      },
      status: orderData?.orderStatus?.trim() || "",
      payment: {
        method: orderData?.paymentMethod?.trim() || "",
      },
    };
  };

  const showTempMessage = (setter, message) => {
  setter(message);
  setTimeout(() => setter(""), 3000);
};


  const handleInput = (e) => {
    const { name, value } = e?.target || "";
    setOrderData((prev) => {
      return { ...prev, [name]: value };
    });
  };

  const onSubmit = async () => {
    setMessage("");
    setError("");

    const flag = formValidation();
    if (!flag) {
      showTempMessage(setError,"Please Fill all field..")
      return;
    }

    try {
      const formatedData = getFormatedData();
      const data = await postOrder(formatedData);

      if (data?.error) {
        showTempMessage(setError,data.error)
      } else {
        showTempMessage(setMessage,data.message)
        await fetchOrders();
        setOrderData({
          email: "",
          name: "",
          id: "",
          orderStatus: "",
          paymentMethod: "",
          phone: "",
        });
      }
    } catch (err) {
      showTempMessage(setError,"Something went wrong. Please try again.")
    }
  };

  const handleUpdate = async () => {
    setMessage("");
    setError("");

    try {
      const formatedData = getFormatedData();
      const data = await putOrder(formatedData);

      if (data?.error) {
        showTempMessage(setError,data.error)
      } else {
        showTempMessage(setMessage,data.message)
        await fetchOrders();
        setOrderData({
          email: "",
          name: "",
          id: "",
          orderStatus: "",
          paymentMethod: "",
          phone: "",
        });
        setIsEdit(false);
      }
    } catch (err) {
      showTempMessage(setError,"Update failed. Please try again.")
    }
  };

  return (
    <>
      {message && (
        <Alert
          severity="success"
          variant="filled"
          sx={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            width: "90%",
            maxWidth: 600,
          }}
        >
          {message}
        </Alert>
      )}
      {error && (
        <Alert
          severity="error"
          variant="filled"
          sx={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            width: "90%",
            maxWidth: 600,
          }}
        >
          {error}
        </Alert>
      )}
      <div className="flex justify-center mb-5">
        <div className="flex w-[60%] md:w-[50%] lg:w-[40%] bg-white p-5 min-h-[500px] justify-center rounded-xl shadow-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!isEdit) {
                onSubmit();
              } else {
                handleUpdate();
              }
            }}
            className="flex flex-col w-[90%] justify-between"
          >
            <TextField
              id="outlined-basic-id"
              label="Order ID"
              variant="outlined"
              name="id"
              value={orderData.id}
              onChange={handleInput}
              disabled={isEdit}
              onKeyDown={(e) => {
                const notAllowedKeys = [
                  "-",
                  "e",
                  ".",
                  "+",
                  "ArrowUp",
                  "ArrowDown",
                ];
                const allowedKeys = [
                  "Backspace",
                  "ArrowLeft",
                  "ArrowRight",
                  "Delete",
                  "Tab",
                  "Delete",
                ];
                if (notAllowedKeys.includes(e.key)) {
                  e.preventDefault();
                } else if (
                  orderData?.id?.trim().length >= 10 &&
                  !allowedKeys.includes(e.key)
                ) {
                  e.preventDefault();
                }
              }}
            />
            <span className="text-red-500 text-[14px]">{formError.id}</span>
            <TextField
              id="outlined-basic-name"
              label="Name"
              variant="outlined"
              name="name"
              value={orderData.name}
              onChange={handleInput}
              onKeyDown={(e) => {
                const format = /^[a-zA-Z ]$/;
                const allowedKeys = [
                  "Backspace",
                  "ArrowLeft",
                  "ArrowRight",
                  "Delete",
                  "Tab",
                  "Delete",
                ];
                if (!format.test(e.key) && !allowedKeys.includes(e.key)) {
                  e.preventDefault();
                }
                if (
                  orderData?.name?.trim().length >= 30 &&
                  !allowedKeys.includes(e.key)
                ) {
                  e.preventDefault();
                }
              }}
            />
            <span className="text-red-500 text-[14px]">{formError.name}</span>
            <TextField
              id="outlined-basic-email"
              type="email"
              label="Email"
              variant="outlined"
              name="email"
              value={orderData.email}
              onChange={handleInput}
            />
            <span className="text-red-500 text-[14px]">{formError.email}</span>
            <TextField
              id="outlined-basic-phone"
              label="Phone"
              variant="outlined"
              name="phone"
              value={orderData.phone}
              onChange={handleInput}
              onKeyDown={(e) => {
                const notAllowedKeys = [
                  "-",
                  "e",
                  ".",
                  "+",
                  "ArrowUp",
                  "ArrowDown",
                ];
                const allowedKeys = [
                  "Backspace",
                  "ArrowLeft",
                  "ArrowRight",
                  "Delete",
                  "Tab",
                  "Delete",
                ];
                if (notAllowedKeys.includes(e.key)) {
                  e.preventDefault();
                }
                if (
                  orderData?.phone?.trim().length >= 10 &&
                  !allowedKeys.includes(e.key)
                ) {
                  e.preventDefault();
                }
              }}
            />
            <span className="text-red-500 text-[14px]">{formError.phone}</span>
            <FormControl fullWidth>
              <InputLabel id="order-status-label">Order Status</InputLabel>
              <Select
                id="order-status"
                labelId="order-status-label"
                label="Order Status"
                name="orderStatus"
                value={orderData.orderStatus}
                onChange={handleInput}
              >
                <MenuItem value="processing">processing</MenuItem>
                <MenuItem value="shipped">shipped</MenuItem>
                <MenuItem value="delivered">delivered</MenuItem>
                <MenuItem value="cancelled">cancelled</MenuItem>
              </Select>
            </FormControl>
            <span className="text-red-500 text-[14px]">
              {formError.orderStatus}
            </span>
            <FormControl fullWidth>
              <InputLabel id="payment-method-label">Payment Method</InputLabel>
              <Select
                id="payment-method"
                labelId="payment-method-label"
                label="Payment Method"
                name="paymentMethod"
                value={orderData.paymentMethod}
                onChange={handleInput}
              >
                <MenuItem value="credit_card">credit_card</MenuItem>
                <MenuItem value="debit_card">debit_card</MenuItem>
                <MenuItem value="paypal">paypal</MenuItem>
                <MenuItem value="bank_transfer">bank_transfer</MenuItem>
              </Select>
            </FormControl>
            <span className="text-red-500 text-[14px]">
              {formError.paymentMethod}
            </span>
            <div className="flex items-center justify-center">
              {!isEdit ? (
                <Button variant="contained" type="submit">
                  Submit
                </Button>
              ) : (
                <div className="flex justify-evenly w-full">
                  <Button variant="contained" type="submit">
                    Update
                  </Button>
                  <Button
                    variant="contained"
                    type="button"
                    onClick={() => {
                      setOrderData({
                        id: "",
                        name: "",
                        email: "",
                        phone: "",
                        orderStatus: "",
                        paymentMethod: "",
                      });
                      setIsEdit(false);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Form;
