import mongoose from 'mongoose';

const medicalRecordSchema = new mongoose.Schema(
  {
    patientRecord: {
      type: String,
      required: true,
    },
    medicalHistory: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const Medical = mongoose.model('Medical', medicalRecordSchema);
