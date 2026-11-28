// backend/models/MedicalRecord.js
import mongoose from "mongoose";

const recordSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    diagnosis: { type: String, required: true },

    treatment: { type: String },

    prescriptions: [
      {
        medicine: String,
        dosage: String,
        duration: String,
      },
    ],

    attachments: [
      {
        url: String,
        type: String,
      },
    ],
  },
  { timestamps: true }
);

recordSchema.index({ patient: 1 });
recordSchema.index({ doctor: 1 });
recordSchema.index({ hospital: 1 });

export default mongoose.model("MedicalRecord", recordSchema);
