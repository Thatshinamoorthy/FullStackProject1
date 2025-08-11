import React, { useState, useEffect } from "react";
import Form from "./Form";
import TableData from "./TableData";
import {
  deleteOrder,
  getOrders,
  postOrder,
  putOrder,
} from "../API/apiCalls.js";

const FormWithTable = () => {
  const [orderData, setOrderData] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    orderStatus: "",
    paymentMethod: "",
  });
  const [isEdit, setIsEdit] = useState(false);
  const [formError, setFormError] = useState({});
  const [ordersData, setOrdersData] = useState([]);

  const formValidation = () => {
    const error = {};
    let flag = true;
    if (!orderData?.name?.trim().length || 0) {
      error.name = "Please Enter Name..";
      flag = false;
    }
    if (!orderData?.id?.trim().length || 0) {
      error.id = "Please Enter OrderID..";
      flag = false;
    }
    if (!orderData?.email?.trim().length || 0) {
      error.email = "Please Enter Email..";
      flag = false;
    }
    if (!orderData?.orderStatus?.trim().length || 0) {
      error.orderStatus = "Please Enter Order Status..";
      flag = false;
    }
    if (!orderData?.paymentMethod?.trim().length || 0) {
      error.paymentMethod = "Please Enter Payment Method..";
      flag = false;
    }
    if (!orderData?.phone?.trim().length || 0) {
      error.phone = "Please Enter Phone..";
      flag = false;
    }
    setFormError(error);
    return flag;
  };

  const fetchOrders = async () => {
    const data = await getOrders();
    const updatedData = data.reverse().map(item=>({
      ...item,
      isDeleted:false
    }))
    setOrdersData(updatedData);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleEdit = (row) => {
    const editData = {
      id: row?.orderNumber || "",
      name: row?.customer?.name || "",
      email: row?.customer?.email || "",
      phone: row?.customer?.phone || "",
      orderStatus: row?.status || "",
      paymentMethod: row?.payment?.method || "",
    };
    setOrderData(editData);
    setIsEdit(true);
    setFormError("")
  };

  return (
    <div className="bg-gray-100 pt-5">
      <div>
        <Form
          orderData={orderData}
          setOrderData={setOrderData}
          isEdit={isEdit}
          setIsEdit={setIsEdit}
          formValidation={formValidation}
          formError={formError}
          putOrder={putOrder}
          postOrder={postOrder}
          getOrders={getOrders}
          setTableData={setOrdersData}
          fetchOrders={fetchOrders}
        />
      </div>
      <div className="flex justify-center">
        <TableData
          handleEdit={handleEdit}
          setOrderData={setOrderData}
          setIsEdit={setIsEdit}
          ordersData={ordersData}
          deleteOrder={deleteOrder}
          fetchOrders={fetchOrders}
          setOrdersData={setOrdersData}
        />
      </div>
    </div>
  );
};

export default FormWithTable;
