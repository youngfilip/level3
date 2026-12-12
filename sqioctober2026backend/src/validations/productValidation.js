const joi = require("joi");

const validateProduct = (object) => {
  const schema = joi.object().keys({
    title: joi
      .string()
      .required()
      .trim()
      .error(new Error("Please product title")),
    description: joi
      .string()
      .required()
      .trim()
      .error(new Error("Please product description")),
    price: joi
      .string()
      .required()
      .trim()
      .error(new Error("Please product price")),
  });

  return schema.validate(object);
};


module.exports = {validateProduct}