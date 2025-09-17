const [customeremail, setCustomerEmail] = useState("");
 <div className="mb-3">
          <label >enter your email</label>
            <inputtype ="email" className="form-control" value={customeremail} onChange={(e) => setCustomerEmail(e.target.value)} />
        </div>


const templateparams = {
    order_id: order.orderid,
    orders:cartitems.map(item=>({name:item.name, 
                                price:(item.price*item.quantity).toFixed
                                 units :item.quantity})


     cost:
       shipping:50,
       tax:taxamount.tofixed(2),
         total:finalprice.tofixed(2),
},
        email:customeremail
      };