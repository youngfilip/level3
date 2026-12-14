import React from "react";

const AppButton = ({
  text,
  textColor,
  bgColor,
  useBorder,
  handleClick,
  type,
  disbaled,
}) => {
  return (
    <button
      type={type ? type : "button"}
      onClick={handleClick}
      style={{
        color: textColor ? textColor : "black",
        backgroundColor: bgColor ? bgColor : "white",
        borderRadius: useBorder ? useBorder : "1px solid white",

        ...style.button,
      }}

      disabled = {disbaled}
    >
      {text ? text : "blue"}
    </button>
  );
};

const style = {
  button: {
    padding: "14px 20px",
    fontSize: "14px",
    fontWeight: 500,
    border: "none",
  },
};

export default AppButton;
