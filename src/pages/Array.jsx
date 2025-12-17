import React from "react";

const Array = () => {
  const cardData = [
    {
      id: 1,
      title: "Calvien klien",
      description: "Clothing Brand",
    },
    {
      id: 2,
      title: "Apple",
      description: "Mobile Brand",
    },
    {
      id: 3,
      title: "DIOR",
      description: "Jewel Brand",
    },
  ];

  return (
    <>
      <div className="container"  style={{ display: "flex" ,justifyContent:"space-around",padding:"20px"}}>
        {cardData.map((eachData, id) => (
          <div className="p-4 border border-primary ">
            <h2>{eachData.title}</h2>
            <p>{eachData.description}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Array;
