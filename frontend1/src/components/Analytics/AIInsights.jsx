import React from "react";
import {
  Brain,
  Users,
  CheckCircle,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

const AIInsights = ({ aiSummary }) => {
  if (!aiSummary) {
    return (
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-10 text-center">
        <Brain className="mx-auto text-slate-400 mb-3" size={45} />
        <h2 className="text-xl font-semibold text-slate-700">
          AI Insights Not Available
        </h2>

        <p className="text-slate-500 mt-2">
          AI meeting summary will appear after analysis.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">

      {/* Header */}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            🤖 AI Meeting Insights
          </h2>

          <p className="text-slate-500 mt-1">
            Automatically generated meeting analysis
          </p>
        </div>

        <div className="bg-indigo-100 rounded-2xl p-3">
          <Brain className="text-indigo-600" size={28} />
        </div>
      </div>

      {/* Overview Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div className="bg-slate-50 rounded-2xl p-4 border">
          <Users className="text-blue-600 mb-2" size={24} />
          <p className="text-sm text-slate-500">Total Students</p>
          <h3 className="text-2xl font-bold text-slate-800">
            {aiSummary.totalStudents}
          </h3>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 border">
          <CheckCircle className="text-green-600 mb-2" size={24} />
          <p className="text-sm text-slate-500">Attendance</p>
          <h3 className="text-2xl font-bold text-slate-800">
            {aiSummary.attendance}
          </h3>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 border">
          <TrendingUp className="text-purple-600 mb-2" size={24} />
          <p className="text-sm text-slate-500">
            Average Engagement
          </p>
          <h3 className="text-2xl font-bold text-slate-800">
            {aiSummary.averageEngagement}%
          </h3>
        </div>

      </div>

      {/* AI Summary */}

      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 mb-5">

        <h3 className="font-semibold text-indigo-700 mb-3">
          📋 AI Summary
        </h3>

        <p className="text-slate-700 leading-7">
          {aiSummary.summary}
        </p>

      </div>

      {/* Recommendation */}

      <div className="bg-green-50 border border-green-100 rounded-2xl p-5">

        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="text-green-600" size={22} />

          <h3 className="font-semibold text-green-700">
            AI Recommendation
          </h3>
        </div>

        <p className="text-slate-700 leading-7">
          {aiSummary.recommendation}
        </p>

      </div>

    </div>
  );
};

export default AIInsights;