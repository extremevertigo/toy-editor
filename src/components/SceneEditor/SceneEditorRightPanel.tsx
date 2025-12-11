import React from 'react';

const SceneEditorRightPanel: React.FC = () => {
    return (
        <div className="h-full flex flex-col bg-white">
            <div className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-4">
                    {/* Compositing Section */}
                    <div>
                        <label className="block text-xs font-medium text-filmforge-text-secondary mb-2">
                            Compositing
                        </label>
                        <div className="space-y-2">
                            <div>
                                <label className="block text-xs text-filmforge-text-secondary mb-1">
                                    Opacity
                                </label>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    defaultValue="100"
                                    className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Transitions Section */}
                    <div>
                        <label className="block text-xs font-medium text-filmforge-text-secondary mb-2">
                            Transitions
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                className="w-full px-3 py-2 text-sm border border-filmforge-border-light rounded hover:bg-gray-100 transition-colors text-filmforge-text"
                            >
                                Fade In
                            </button>
                            <button
                                type="button"
                                className="w-full px-3 py-2 text-sm border border-filmforge-border-light rounded hover:bg-gray-100 transition-colors text-filmforge-text"
                            >
                                Fade Out
                            </button>
                        </div>
                    </div>

                    {/* Future properties will be added here */}
                    <div className="text-center text-filmforge-text-secondary mt-8">
                        <p className="text-xs opacity-60">
                            Additional properties will appear here
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SceneEditorRightPanel;
