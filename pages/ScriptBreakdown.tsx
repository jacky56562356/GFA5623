import React from 'react';

export default function ScriptBreakdown() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <div className="max-w-7xl mx-auto w-full px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          AI 剧本分镜头转换器
        </h1>
        <p className="text-gray-400 mb-6">
          智能将剧本转换为分镜头脚本，实时生成画面图
        </p>
        <div className="w-full rounded-xl overflow-hidden shadow-2xl"
             style={{ height: 'calc(100vh - 200px)', minHeight: '700px' }}>
          <iframe
            src="https://service-252823241713.us-west2.run.app"
            width="100%"
            height="100%"
            style={{ border: 'none' }}
            allow="clipboard-read; clipboard-write"
            title="AI剧本分镜头转换器"
          />
        </div>
      </div>
    </div>
  );
}
