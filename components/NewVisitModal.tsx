import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Visit, GeneratedNotes } from '../types';
import { generateNotesFromTranscript } from '../services/geminiService';
import { MicrophoneIcon } from './icons/MicrophoneIcon';

interface NewVisitModalProps {
  onClose: () => void;
  onSave: (visit: Visit) => void;
}

// Add this interface for browser compatibility with SpeechRecognition API
interface CustomWindow extends Window {
  SpeechRecognition: any;
  webkitSpeechRecognition: any;
}
declare const window: CustomWindow;

const NewVisitModal: React.FC<NewVisitModalProps> = ({ onClose, onSave }) => {
  const [transcript, setTranscript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  
  const recognitionRef = useRef<any>(null);
  const isSpeechRecognitionSupported = typeof window !== 'undefined' && (!!window.SpeechRecognition || !!window.webkitSpeechRecognition);

  const handleToggleRecording = useCallback(() => {
    if (!isSpeechRecognitionSupported) {
      setError("Speech recognition is not supported in this browser.");
      return;
    }

    if (isRecording) {
      if(recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setError(null);
      setTranscript(''); // Clear previous transcript on new recording
      setIsRecording(true);
    };

    recognition.onresult = (event: any) => {
      const fullTranscript = Array.from(event.results)
        .map((result: any) => result[0])
        .map((result) => result.transcript)
        .join('');
      setTranscript(fullTranscript);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError('Microphone access was denied. Please enable it in your browser settings.');
      } else {
        setError(`An error occurred during recording: ${event.error}`);
      }
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
      recognitionRef.current = null;
    };
    
    recognition.start();
  }, [isRecording, isSpeechRecognitionSupported]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const handleGenerateNotes = async () => {
    if (!transcript.trim()) {
      setError('Please provide a conversation transcript.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const generatedNotes: GeneratedNotes = await generateNotesFromTranscript(transcript);
      const newVisit: Visit = {
        date: new Date().toISOString(),
        ...generatedNotes,
      };
      onSave(newVisit);
      onClose();
    } catch (err: unknown) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('An unknown error occurred.');
        }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-slate-900">Add New Visit</h2>
          <p className="text-sm text-slate-500">Record the conversation or paste the transcript to automatically generate notes.</p>
        </div>
        <div className="p-6 overflow-y-auto flex-grow">
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="transcript" className="block text-sm font-medium text-slate-700">
              Conversation Transcript
            </label>
            {isSpeechRecognitionSupported && (
                <button
                    onClick={handleToggleRecording}
                    disabled={isLoading}
                    className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background h-9 px-3 ${
                        isRecording 
                        ? 'bg-red-600 text-white hover:bg-red-700'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                >
                    <MicrophoneIcon className="w-4 h-4 mr-2" />
                    {isRecording ? 'Stop Recording' : 'Start Recording'}
                </button>
            )}
          </div>
          <textarea
            id="transcript"
            rows={12}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder={isRecording ? "Listening..." : "Click 'Start Recording' or paste the conversation here..."}
            disabled={isLoading || isRecording}
          />
          {!isSpeechRecognitionSupported && <p className="text-amber-600 text-sm mt-2">Live recording is not supported on this browser. Please paste the transcript manually.</p>}
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>
        <div className="flex justify-end items-center gap-4 p-6 border-t bg-slate-50 rounded-b-lg">
          <button
            onClick={onClose}
            disabled={isLoading || isRecording}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background border border-input bg-background hover:bg-slate-100 hover:text-accent-foreground h-9 px-3"
          >
            Cancel
          </button>
          <button
            onClick={handleGenerateNotes}
            disabled={isLoading || !transcript.trim() || isRecording}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-indigo-600 text-white hover:bg-indigo-700 h-9 px-4"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              'Generate Notes & Prescription'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewVisitModal;
