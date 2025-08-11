import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";

const TableData = ({ handleEdit, setIsEdit, setOrderData, ordersData, deleteOrder, fetchOrders,setOrdersData }) => {
  //hard delete function
  const handleDelete = async (del) => {
    await deleteOrder(del);
    await fetchOrders();
    setIsEdit(false);
    setOrderData({
      email: "",
      name: "",
      id: "",
      orderStatus: "",
      paymentMethod: "",
      phone: "",
    });
  };

  //soft delete function
  const handleSoftDelete = (del)=>{
    const updatedOrdersData = ordersData.map(item=>
      item.orderNumber === del.orderNumber ? {...item,isDeleted:true} : item
    );
    setOrdersData(updatedOrdersData);
  }
  const filteredOrders = ordersData.filter(order => !order.isDeleted);

  return (
    <div className="bg-white max-h-[400px] overflow-x-auto overflow-y-auto mb-10 shadow-2xl">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Order ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Order Status</TableCell>
            <TableCell>Payment Method</TableCell>
            <TableCell>Operations</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredOrders?.map((val, idx) => (
            <TableRow key={idx}>
              <TableCell>{val?.orderNumber || ""}</TableCell>
              <TableCell>{val?.customer?.name || ""}</TableCell>
              <TableCell>{val?.customer?.email || ""}</TableCell>
              <TableCell>{val?.customer?.phone || ""}</TableCell>
              <TableCell>{val?.status || ""}</TableCell>
              <TableCell>{val?.payment?.method || ""}</TableCell>
              <TableCell>
                <div className="flex">
                  <IconButton>
                    <EditIcon color="success" onClick={() => handleEdit(val)} />
                  </IconButton>
                  <IconButton>
                    <DeleteIcon
                      color="error"
                      onClick={() =>
                        handleSoftDelete({ orderNumber: val?.orderNumber || "" })
                      }
                    />
                  </IconButton>
                </div>
              </TableCell>
            </TableRow>
          )) || []}
        </TableBody>
      </Table>
    </div>
  );
};

export default TableData;
