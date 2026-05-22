import mongoose from 'mongoose';

const translationSchema = new mongoose.Schema(
  {
    sourceText: { type: String, required: true },
    translatedText: { type: String, required: true },
    sourceLang: { type: String, required: true },
    targetLang: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Translation', translationSchema);
