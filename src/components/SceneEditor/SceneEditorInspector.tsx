import React, { useState, useRef } from 'react';
import { useCanvas } from '../../contexts/TimelineContext';
import { Upload, Film, Image as ImageIcon, Plus } from 'lucide-react';

const SceneEditorInspector: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Media');
    const { addMediaFromFile, addMediaToTimeline, nodes } = useCanvas();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const mediaNodeId = await addMediaFromFile(file);
            // Automatically add to timeline after uploading
            if (mediaNodeId) {
                addMediaToTimeline(mediaNodeId);
            }
        }

        // Reset input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleAddToTimeline = (e: React.MouseEvent, mediaNodeId: string) => {
        e.preventDefault();
        e.stopPropagation();
        addMediaToTimeline(mediaNodeId);
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const [textValue, setTextValue] = useState('Your text here');
    const [textPosition, setTextPosition] = useState<'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'>('center');

    return (
        <div className="h-full flex flex-col bg-white">
            {/* Header with Tabs */}
            <div className="p-4 border-b border-filmforge-border-light">
                <div className="flex gap-1">
                    <button
                        onClick={() => setActiveTab('Media')}
                        className={`px-3 py-2 text-sm rounded hover:bg-gray-100 transition-colors ${
                            activeTab === 'Media' ? 'bg-gray-100 text-filmforge-text' : 'text-filmforge-text-secondary'
                        }`}
                    >
                        Media
                    </button>
                    <button
                        onClick={() => setActiveTab('Audio')}
                        className={`px-3 py-2 text-sm rounded hover:bg-gray-100 transition-colors ${
                            activeTab === 'Audio' ? 'bg-gray-100 text-filmforge-text' : 'text-filmforge-text-secondary'
                        }`}
                    >
                        Audio
                    </button>
                    <button
                        onClick={() => setActiveTab('Text')}
                        className={`px-3 py-2 text-sm rounded hover:bg-gray-100 transition-colors ${
                            activeTab === 'Text' ? 'bg-gray-100 text-filmforge-text' : 'text-filmforge-text-secondary'
                        }`}
                    >
                        Text
                    </button>
                </div>
            </div>

            <div className="flex-1 p-4 overflow-y-auto">
                {activeTab === 'Media' ? (
                    <div className="space-y-4">
                        {/* Upload Section */}
                        <div className="space-y-2">
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="video/*,image/*"
                                multiple
                                onChange={handleFileSelect}
                                className="hidden"
                                id="media-upload"
                            />
                            <label
                                htmlFor="media-upload"
                                className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-filmforge-text cursor-pointer transition-colors border border-filmforge-border-light rounded"
                            >
                                <Upload className="w-4 h-4" />
                                <span className="text-sm font-medium">Upload Media</span>
                            </label>
                            <p className="text-xs text-filmforge-text-muted text-center">
                                Supports MP4, MOV, JPG, PNG
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <p className="text-sm text-filmforge-text">Add a text overlay on top of the preview.</p>
                        <textarea
                            className="w-full border border-filmforge-border-light rounded px-3 py-2 text-sm resize-none"
                            rows={3}
                            value={textValue}
                            onChange={(e) => setTextValue(e.target.value)}
                            placeholder="Enter overlay text"
                        />
                        <div className="grid grid-cols-3 gap-2 text-xs text-filmforge-text">
                            {[
                                { label: 'Top Left', value: 'top-left' },
                                { label: 'Top', value: 'top-center' },
                                { label: 'Top Right', value: 'top-right' },
                                { label: 'Left', value: 'center-left' },
                                { label: 'Center', value: 'center' },
                                { label: 'Right', value: 'center-right' },
                                { label: 'Bottom Left', value: 'bottom-left' },
                                { label: 'Bottom', value: 'bottom-center' },
                                { label: 'Bottom Right', value: 'bottom-right' }
                            ].map(option => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setTextPosition(option.value as 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right')}
                                    className={`border border-filmforge-border-light rounded px-2 py-1 ${
                                        textPosition === option.value ? 'bg-[#1C0F09] text-white' : 'bg-white'
                                    }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() =>
                                window.dispatchEvent(
                                    new CustomEvent('add-text-overlay', { detail: { text: textValue, position: textPosition } })
                                )
                            }
                            disabled={!textValue.trim()}
                            className="w-full px-4 py-3 bg-[#1C0F09] text-white rounded-sm hover:bg-[#1C0F09]/90 transition-colors text-sm font-medium disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            Add Text Overlay
                        </button>
                        <p className="text-xs text-filmforge-text-muted">
                            Text appears centered over the preview; styling/positioning can be refined later.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SceneEditorInspector;
