import React from 'react';
import { useSelector } from 'react-redux';

const PlaceOrder = () => {
  const userDetails = useSelector((state) => state.users.userDetails);

  return (
    <div style={{ textAlign: 'center', marginTop: '80px' }}>
      {userDetails ? (
        <>
          <h1>🎉 Congratulations {userDetails.name}!</h1>
          <h2>Your order has been placed successfully.</h2>

          <p>
            📦 It will be delivered to:
          </p>

          <p>
            <strong>{userDetails.address}</strong>, {userDetails.city} - {userDetails.pincode}
          </p>

          <p>📞 Contact: {userDetails.phone}</p>
        </>
      ) : (
        <h2>No order details found</h2>
      )}
    </div>
  );
};

export default PlaceOrder;
