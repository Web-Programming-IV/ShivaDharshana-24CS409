import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";

const VALID_TYPES = ["income", "expense"];
const UPDATABLE_FIELDS = ["title", "amount", "type", "category", "date", "note"];

const validateTransactionInput = (body, { isUpdate = false } = {}) => {
  const errors = [];
  const data = {};

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { data, errors: ["Request body must be a JSON object."] };
  }

  if (isUpdate) {
    const hasAnyField = UPDATABLE_FIELDS.some((field) =>
      Object.prototype.hasOwnProperty.call(body, field)
    );
    if (!hasAnyField) {
      return {
        data,
        errors: [
          "Provide at least one field to update (title, amount, type, category, date, or note).",
        ],
      };
    }
  }

  if (!isUpdate || Object.prototype.hasOwnProperty.call(body, "title")) {
    if (typeof body.title !== "string" || body.title.trim().length === 0) {
      errors.push("Title is required and must be a non-empty string.");
    } else {
      data.title = body.title.trim();
    }
  }

  if (!isUpdate || Object.prototype.hasOwnProperty.call(body, "amount")) {
    const rawAmount = body.amount;
    if (
      rawAmount === undefined ||
      rawAmount === null ||
      rawAmount === "" ||
      typeof rawAmount === "boolean"
    ) {
      errors.push("Amount is required and must be a number of at least 0.01.");
    } else {
      const parsedAmount = Number(rawAmount);
      if (!Number.isFinite(parsedAmount) || parsedAmount < 0.01) {
        errors.push("Amount must be a valid number greater than or equal to 0.01.");
      } else {
        data.amount = parsedAmount;
      }
    }
  }

  if (!isUpdate || Object.prototype.hasOwnProperty.call(body, "type")) {
    if (typeof body.type !== "string" || !VALID_TYPES.includes(body.type)) {
      errors.push("Type is required and must be either 'income' or 'expense'.");
    } else {
      data.type = body.type;
    }
  }

  if (!isUpdate || Object.prototype.hasOwnProperty.call(body, "category")) {
    if (typeof body.category !== "string" || body.category.trim().length === 0) {
      errors.push("Category is required and must be a non-empty string.");
    } else {
      data.category = body.category.trim();
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "date") && body.date !== undefined) {
    if (body.date === null || body.date === "") {
      errors.push("Date must be a valid date value.");
    } else {
      const parsedDate = new Date(body.date);
      if (Number.isNaN(parsedDate.getTime())) {
        errors.push("Date must be a valid date value.");
      } else {
        data.date = parsedDate;
      }
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "note") && body.note !== undefined) {
    if (typeof body.note !== "string") {
      errors.push("Note must be a string.");
    } else {
      data.note = body.note.trim();
    }
  }

  return { data, errors };
};

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const getTransactions = async (req, res, next) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1, createdAt: -1 });
    return res.status(200).json({
      status: "ok",
      count: transactions.length,
      data: transactions,
    });
  } catch (error) {
    return next(error);
  }
};

export const getTransactionById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid transaction ID format.",
      });
    }

    const transaction = await Transaction.findById(id);
    if (!transaction) {
      return res.status(404).json({
        status: "error",
        message: "Transaction not found.",
      });
    }

    return res.status(200).json({ status: "ok", data: transaction });
  } catch (error) {
    return next(error);
  }
};

export const createTransaction = async (req, res, next) => {
  try {
    const { data, errors } = validateTransactionInput(req.body, { isUpdate: false });
    if (errors.length > 0) {
      return res.status(400).json({ status: "error", message: errors[0], errors });
    }

    const transaction = await Transaction.create(data);
    return res.status(201).json({
      status: "ok",
      message: "Transaction created successfully.",
      data: transaction,
    });
  } catch (error) {
    return next(error);
  }
};

export const updateTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid transaction ID format.",
      });
    }

    const { data, errors } = validateTransactionInput(req.body, { isUpdate: true });
    if (errors.length > 0) {
      return res.status(400).json({ status: "error", message: errors[0], errors });
    }

    const updated = await Transaction.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({
        status: "error",
        message: "Transaction not found.",
      });
    }

    return res.status(200).json({
      status: "ok",
      message: "Transaction updated successfully.",
      data: updated,
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteTransaction = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        status: "error",
        message: "Invalid transaction ID format.",
      });
    }

    const deleted = await Transaction.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        status: "error",
        message: "Transaction not found.",
      });
    }

    return res.status(200).json({
      status: "ok",
      message: "Transaction deleted successfully.",
      data: deleted,
    });
  } catch (error) {
    return next(error);
  }
};
