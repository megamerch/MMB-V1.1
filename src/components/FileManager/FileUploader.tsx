import React, { useRef } from 'react';
import { Upload, Plus } from 'lucide-react';
import { UserFolder } from './FileManager';

interface FileUploaderProps {
  onUpload: (files: File[]) => Promise<any>;
  uploading: boolean;
  currentFolder: UserFolder | null;
  showFolderSelection?: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({
  onUpload,
  uploading,
  currentFolder,
  showFolderSelection = false
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      try {
        await onUpload(files);
        // Reset input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } catch (error) {
        console.error('Upload failed:', error);
      }
    }
  };

  return (
    <div className="flex items-center space-x-2">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".png,.pdf,.eps"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading}
        className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium whitespace-nowrap"
      >
        {uploading ? (
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
        ) : (
          <Upload className="h-4 w-4" />
        )}
        <span>
          {uploading 
            ? 'Uploading...' 
            : showFolderSelection
              ? 'Upload & Choose Folder'
              : currentFolder 
                ? `Upload to ${currentFolder.name.length > 10 ? currentFolder.name.substring(0, 10) + '...' : currentFolder.name}`
                : 'Upload Files'
          }
        </span>
      </button>
    </div>
  );
};

export default FileUploader;