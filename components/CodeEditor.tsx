
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Code2, Send, AlertCircle, CheckCircle } from 'lucide-react';

const codeSchema = z.object({
  language: z.string().min(1, "Language is required"),
  code: z.string()
    .min(10, "Snippet must be at least 10 characters long")
    .max(5000, "Snippet is too large (max 5000 chars)")
});

type CodeFormData = z.infer<typeof codeSchema>;

interface CodeEditorProps {
  language: string;
  onCancel: () => void;
  onSubmitSuccess: (data: CodeFormData) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ language, onCancel, onSubmitSuccess }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<CodeFormData>({
    resolver: zodResolver(codeSchema),
    defaultValues: {
      language: language,
      code: ''
    }
  });

  const processSubmit = async (data: CodeFormData) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    onSubmitSuccess(data);
    reset();
  };

  return (
    <div className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl animate-slide-up">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
            <Code2 className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold text-slate-100">Coding Arena: <span className="text-blue-500">{language}</span></h2>
        </div>
        <button 
          onClick={onCancel}
          className="text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
        >
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit(processSubmit)} className="p-8 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            Your Implementation
            {errors.code && <span className="text-red-500 normal-case flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.code.message}</span>}
          </label>
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-xl blur group-focus-within:opacity-100 opacity-0 transition duration-500"></div>
            <textarea
              {...register('code')}
              placeholder={`Write your ${language} code here...`}
              className={`relative w-full h-80 bg-slate-950 text-blue-100 font-mono text-sm p-6 rounded-xl border ${errors.code ? 'border-red-500/50' : 'border-slate-800'} focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none transition-all placeholder:text-slate-700`}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <div className="text-slate-500 text-xs font-medium">
             <p>• Validating with Zod schema</p>
             <p>• Clean, optimized code expected</p>
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 overflow-hidden"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Deploy Code <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CodeEditor;
