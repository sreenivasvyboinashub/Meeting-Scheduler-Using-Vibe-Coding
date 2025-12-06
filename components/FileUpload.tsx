import React, { useRef, useState } from 'react';
import { Upload, FileText, Loader2, X } from 'lucide-react';
import { FileData } from '../types';

interface FileUploadProps {
  onFileSelect: (file: FileData) => void;
  isLoading: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, isLoading }) => {
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type (basic validation)
    const validTypes = ['application/pdf', 'text/plain', 'text/markdown', 'image/jpeg', 'image/png'];
    // We can support more if needed, but these are safe defaults for "Any doc" usually meaning PDF/Text/Images in GenAI context.
    // Note: Word docs (.docx) are binary and not directly supported as inlineData mime types easily without conversion, 
    // but PDF is the standard interchange format. We'll stick to types Gemini handles natively for simplicity + robustness.
    
    if (file.size > 20 * 1024 * 1024) {
        setError("File size too large (max 20MB)");
        return;
    }

    setFileName(file.name);
    setError(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data URL prefix (e.g., "data:application/pdf;base64,")
      const base64Data = base64String.split(',')[1];
      
      onFileSelect({
        name: file.name,
        mimeType: file.type,
        data: base64Data
      });
    };
    reader.onerror = () => {
        setError("Failed to read file");
    };
    reader.readAsDataURL(file);
  };

  const clearFile = () => {
      setFileName(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full">
      <div 
        className={`
          relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200
          ${fileName ? 'border-primary/50 bg-primary/5' : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.md,.jpg,.jpeg,.png"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          disabled={isLoading}
        />
        
        <div className="flex flex-col items-center justify-center space-y-4">
          {isLoading ? (
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          ) : fileName ? (
             <FileText className="w-10 h-10 text-primary" />
          ) : (
            <Upload className="w-10 h-10 text-slate-400" />
          )}
          
          <div className="text-sm">
            {isLoading ? (
                <span className="text-primary font-medium">Analyzing document...</span>
            ) : fileName ? (
                <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-700">{fileName}</span>
                    <button onClick={(e) => {
                        e.preventDefault();
                        clearFile();
                    }} className="p-1 hover:bg-slate-200 rounded-full z-10 relative">
                        <X className="w-4 h-4 text-slate-500" />
                    </button>
                </div>
            ) : (
                <div className="space-y-1">
                    <p className="font-semibold text-slate-700">Click to upload or drag and drop</p>
                    <p className="text-slate-500">PDF, TXT, MD, Images (max 20MB)</p>
                </div>
            )}
          </div>
        </div>
      </div>
      {error && (
        <p className="mt-2 text-sm text-destructive font-medium">{error}</p>
      )}
    </div>
  );
};