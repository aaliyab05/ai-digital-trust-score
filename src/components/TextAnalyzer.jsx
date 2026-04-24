import React, { useState } from 'react';
import { Search, AlertCircle, CheckCircle2, Loader2, Send, Info, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeText } from '../services/geminiService.js';
import { saveAnalysis, updateUserScore, fetchUser } from '../services/apiService.js';
import { toast } from 'sonner';
import { cn } from '../lib/utils.js';
import { jsPDF } from 'jspdf';

export default function TextAnalyzer({ user }) {
  const [text, setText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setAnalyzing(true);
    setResult(null);
    
    try {
      const analysis = await analyzeText(text);
      const score = (1 - analysis.probability) * 100;
      
      const analysisData = {
        uid: user.uid,
        type: 'text',
        content: text,
        probability: analysis.probability,
        score: score,
        reasoning: analysis.reasoning,
        createdAt: new Date()
      };

      await saveAnalysis(analysisData);
      
      // Update user trust score via API
      const currentData = await fetchUser(user.uid);
      if (currentData) {
        const newTextScore = (currentData.textScore + score) / 2;
        const newTrustScore = (newTextScore * 0.4) + (currentData.imageScore * 0.3) + (currentData.behaviorScore * 0.3);
        
        await updateUserScore(user.uid, {
          textScore: newTextScore,
          trustScore: newTrustScore
        });
      }

      setResult({ ...analysis, score });
      toast.success('Analysis complete!');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Failed to analyze text. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const generatePDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(99, 102, 241);
    doc.text('Digital Trust Analysis Report', 20, 20);
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Generated for: ${user.displayName}`, 20, 30);
    doc.text(`Date: ${new Date().toLocaleString()}`, 20, 37);
    doc.text(`Analysis Type: TEXT`, 20, 44);
    doc.setFontSize(16);
    doc.setTextColor(0);
    doc.text('Trustworthiness Score:', 20, 60);
    doc.setFontSize(24);
    const scoreColor = result.score >= 80 ? [34, 197, 94] : result.score >= 50 ? [245, 158, 11] : [244, 63, 94];
    doc.setTextColor(scoreColor[0], scoreColor[1], scoreColor[2]);
    doc.text(`${Math.round(result.score)}%`, 85, 60);
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('AI Reasoning:', 20, 75);
    doc.setFontSize(11);
    doc.setTextColor(60);
    const splitReasoning = doc.splitTextToSize(result.reasoning, 170);
    doc.text(splitReasoning, 20, 82);
    doc.save(`TrustReport_Text_${Date.now()}.pdf`);
    toast.success('PDF Report generated!');
  };

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-text">Text Analysis</h2>
        <p className="text-muted">Detect misinformation and deceptive patterns in text content.</p>
      </header>

      <div className="bento-card space-y-6">
        <div className="space-y-2">
          <div className="card-title">Content to analyze</div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste an article, social media post, or any text here..."
            className="w-full h-48 p-4 bg-bg border border-border rounded-2xl focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-none text-text"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={analyzing || !text.trim()}
          className="w-full bg-accent text-white py-4 rounded-2xl font-bold hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 shadow-lg shadow-accent/20"
        >
          {analyzing ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Analyzing Content...
            </>
          ) : (
            <>
              <Send size={20} />
              Run Analysis
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bento-card space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-text">Analysis Result</h3>
              <div className="flex gap-2">
                <button 
                  onClick={generatePDF}
                  className="p-2 bg-surface hover:bg-bg rounded-xl border border-border text-accent transition-colors flex items-center gap-2 px-4 text-sm font-bold"
                >
                  <FileText size={18} />
                  Export PDF
                </button>
                <div className={cn(
                  "px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2",
                  result.score >= 80 ? "bg-success/10 text-success border border-success/20" : 
                  result.score >= 50 ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" : 
                  "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                )}>
                  {result.score >= 80 ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                  {Math.round(result.score)}% Trustworthy
                </div>
              </div>
            </div>

            <div className="p-6 bg-bg rounded-2xl border border-border">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-surface rounded-lg border border-border">
                  <Info size={20} className="text-accent" />
                </div>
                <div className="space-y-2">
                  <p className="font-bold text-text text-sm uppercase tracking-wider">AI Reasoning</p>
                  <p className="text-muted leading-relaxed text-sm">
                    {result.reasoning}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border border-border bg-bg/50">
                <p className="text-[10px] text-muted uppercase font-bold tracking-widest mb-1">Fake Probability</p>
                <p className="text-2xl font-black text-text">{(result.probability * 100).toFixed(1)}%</p>
              </div>
              <div className="p-5 rounded-2xl border border-border bg-bg/50">
                <p className="text-[10px] text-muted uppercase font-bold tracking-widest mb-1">Risk Level</p>
                <p className={cn(
                  "text-2xl font-black",
                  result.probability > 0.7 ? "text-rose-500" : 
                  result.probability > 0.3 ? "text-amber-500" : 
                  "text-success"
                )}>
                  {result.probability > 0.7 ? "High" : result.probability > 0.3 ? "Medium" : "Low"}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
