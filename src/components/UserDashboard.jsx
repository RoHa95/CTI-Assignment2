import React from "react";
import AddItem from "./AddItem";

function UserDashboard({addItem }) {
  return (
    <div className="flex flex-col gap-y-4 items-center justify-center">
      <AddItem addItem={addItem} />
     
    </div>
  );
}

export default UserDashboard;
