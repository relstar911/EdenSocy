import React, { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, File, AlertCircle } from 'lucide-react'
import { useBoardContext } from '../context/BoardContext'
import toast from 'react-hot-toast'

const FileUpload: React.FC = () => {
  const { actions } = useBoardContext()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.forEach((file) => {
      const reader = new FileReader()
      
      reader.onload = (e) => {
        const content = e.target?.result as string
        
        const x = Math.random() * 400 + 100
        const y = Math.random() * 300 + 100
        
        let nodeType: 'video' | 'audio' | 'pdf' | 'image' | 'text' = 'text'
        if (file.type.startsWith('image/')) nodeType = 'image'
        else if (file.type.startsWith('video/')) nodeType = 'video'
        else if (file.type.startsWith('audio/')) nodeType = 'audio'
        else if (file.type === 'application/pdf') nodeType = 'pdf'
        
        const newNode = {
          type: nodeType,
          title: file.name,
          content: nodeType === 'image' ? '' : content.substring(0, 200) + '...',
          x,
          y,
          width: 200,
          height: 120,
          metadata: {
            url: content,
            fileSize: file.size,
            mimeType: file.type,
            tags: [nodeType, 'uploaded']
          }
        }
        
        actions.addNode(newNode)
        toast.success(`${file.name} uploaded successfully!`)
      }

      reader.onerror = () => {
        toast.error(`Failed to upload ${file.name}`)
      }

      reader.readAsDataURL(file)
    })
  }, [actions])

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.mov', '.avi', '.mkv'],
      'audio/*': ['.mp3', '.wav', '.m4a', '.ogg'],
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'text/*': ['.txt', '.md']
    },
    maxSize: 100 * 1024 * 1024, // 100MB
    multiple: true
  })

  return (
    <div
      {...getRootProps()}
      className={`
        dropzone
        ${isDragActive ? 'active border-primary-400 bg-primary-50' : ''}
        ${isDragReject ? 'border-red-400 bg-red-50' : ''}
      `}
    >
      <input {...getInputProps()} />
      
      <div className="text-center">
        {isDragReject ? (
          <>
            <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <p className="text-sm text-red-600 font-medium">
              Unsupported file type
            </p>
            <p className="text-xs text-red-500 mt-1">
              Please upload videos, audio, PDFs, or images
            </p>
          </>
        ) : isDragActive ? (
          <>
            <Upload className="w-8 h-8 text-primary-500 mx-auto mb-2" />
            <p className="text-sm text-primary-600 font-medium">
              Drop files here...
            </p>
          </>
        ) : (
          <>
            <File className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 font-medium mb-1">
              Drop files here or click to browse
            </p>
            <p className="text-xs text-gray-500">
              Supports videos, audio, PDFs, images
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Max 100MB per file
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default FileUpload
