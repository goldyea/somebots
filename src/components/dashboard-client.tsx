"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Settings,
  Plus,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Zap,
  Brain,
  Heart,
  Gamepad2,
  BookOpen,
} from "lucide-react";

// Mock data for AI groups
const aiGroups = [
  {
    id: 1,
    name: "Study Squad",
    icon: "📚",
    theme: "academic",
    color: "from-blue-500 to-purple-600",
    active: true,
    members: 3,
  },
  {
    id: 2,
    name: "Therapy Circle",
    icon: "💭",
    theme: "wellness",
    color: "from-green-500 to-teal-600",
    active: false,
    members: 2,
  },
  {
    id: 3,
    name: "Roast Session",
    icon: "🔥",
    theme: "comedy",
    color: "from-red-500 to-orange-600",
    active: false,
    members: 4,
  },
  {
    id: 4,
    name: "Creative Lab",
    icon: "🎨",
    theme: "creative",
    color: "from-pink-500 to-purple-600",
    active: false,
    members: 2,
  },
];

// Mock AI personalities
const aiPersonalities = [
  {
    id: 1,
    name: "Prof. Einstein",
    role: "Strict Teacher",
    avatar: "🧠",
    traits: { intelligence: 95, strictness: 80, humor: 30 },
    status: "active",
  },
  {
    id: 2,
    name: "Curious Sam",
    role: "Eager Student",
    avatar: "🤓",
    traits: { curiosity: 90, energy: 85, focus: 60 },
    status: "active",
  },
  {
    id: 3,
    name: "Chill Vibe",
    role: "Supportive Friend",
    avatar: "😌",
    traits: { empathy: 95, calmness: 90, wisdom: 75 },
    status: "inactive",
  },
];

// Mock chat messages
const chatMessages = [
  {
    id: 1,
    sender: "Prof. Einstein",
    avatar: "🧠",
    message:
      "Today we're diving into quantum mechanics. Are you ready to have your mind blown?",
    timestamp: "2:34 PM",
    type: "ai",
  },
  {
    id: 2,
    sender: "Curious Sam",
    avatar: "🤓",
    message:
      "Wait, wait! Before we start, can someone explain what quantum even means? Like, is it just really small stuff?",
    timestamp: "2:35 PM",
    type: "ai",
  },
  {
    id: 3,
    sender: "You",
    avatar: "👤",
    message: "I'm here to learn! Let's see what you've got.",
    timestamp: "2:36 PM",
    type: "user",
  },
  {
    id: 4,
    sender: "Prof. Einstein",
    avatar: "🧠",
    message:
      "Excellent question, Sam! Quantum refers to the smallest possible discrete unit of any physical property. Think of it as nature's way of saying 'this is as small as it gets.'",
    timestamp: "2:37 PM",
    type: "ai",
  },
];

export default function DashboardClient() {
  const [selectedGroup, setSelectedGroup] = useState(aiGroups[0]);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [messageInput, setMessageInput] = useState("");
  const [promptInput, setPromptInput] = useState("");

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Sidebar - Discord-style server list */}
      <div className="w-80 bg-gradient-to-b from-gray-50 to-gray-100 border-r border-gray-200 flex flex-col">
        {/* AI Groups List */}
        <div className="flex-1 p-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold gradient-text">AI Groups</h2>
            <Button
              size="sm"
              className="gradient-bg hover:scale-105 transition-all duration-300"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-3">
            {aiGroups.map((group) => (
              <div
                key={group.id}
                onClick={() => setSelectedGroup(group)}
                className={`glass-card rounded-2xl p-4 cursor-pointer transition-all duration-300 hover-lift ${
                  selectedGroup.id === group.id
                    ? "neon-glow ring-2 ring-blue-400"
                    : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${group.color} flex items-center justify-center text-2xl`}
                  >
                    {group.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {group.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {group.members} AI personalities
                    </p>
                  </div>
                  {group.active && (
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings at bottom */}
        <div className="p-4 border-t border-gray-200">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-gray-600 hover:text-gray-900"
          >
            <Settings className="w-5 h-5" />
            Settings
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Group Header */}
        <div className="bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${selectedGroup.color} flex items-center justify-center text-3xl`}
              >
                {selectedGroup.icon}
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text">
                  {selectedGroup.name}
                </h1>
                <p className="text-gray-600">
                  AI-powered {selectedGroup.theme} group
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                className={
                  isVoiceEnabled ? "bg-green-100 border-green-300" : ""
                }
              >
                {isVoiceEnabled ? (
                  <Mic className="w-4 h-4" />
                ) : (
                  <MicOff className="w-4 h-4" />
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsMuted(!isMuted)}
                className={isMuted ? "bg-red-100 border-red-300" : ""}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Chat Interface */}
          <div className="flex-1 flex flex-col">
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-4 ${message.type === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-lg flex-shrink-0">
                    {message.avatar}
                  </div>
                  <div
                    className={`max-w-md ${message.type === "user" ? "text-right" : ""}`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm text-gray-900">
                        {message.sender}
                      </span>
                      <span className="text-xs text-gray-500">
                        {message.timestamp}
                      </span>
                    </div>
                    <div
                      className={`glass-card rounded-2xl p-4 ${message.type === "user" ? "gradient-bg text-white" : ""}`}
                    >
                      <p
                        className={
                          message.type === "user"
                            ? "text-white"
                            : "text-gray-800"
                        }
                      >
                        {message.message}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-6 border-t border-gray-200">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                />
                <Button className="gradient-bg hover:scale-105 transition-all duration-300 px-6">
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Right Panel - AI Controls */}
          <div className="w-80 bg-gray-50 border-l border-gray-200 p-6 overflow-y-auto">
            <Tabs defaultValue="personalities" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="personalities">AI Bots</TabsTrigger>
                <TabsTrigger value="controls">Controls</TabsTrigger>
              </TabsList>

              <TabsContent value="personalities" className="space-y-4">
                <h3 className="font-semibold text-lg gradient-text">
                  Active Personalities
                </h3>

                {aiPersonalities.map((personality) => (
                  <Card
                    key={personality.id}
                    className={`hover-lift transition-all duration-300 ${personality.status === "active" ? "ring-2 ring-green-400" : ""}`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-lg">
                            {personality.avatar}
                          </div>
                          <div>
                            <CardTitle className="text-sm">
                              {personality.name}
                            </CardTitle>
                            <p className="text-xs text-gray-600">
                              {personality.role}
                            </p>
                          </div>
                        </div>
                        <div
                          className={`w-3 h-3 rounded-full ${personality.status === "active" ? "bg-green-500" : "bg-gray-400"}`}
                        ></div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        {Object.entries(personality.traits).map(
                          ([trait, value]) => (
                            <div key={trait} className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span className="capitalize text-gray-600">
                                  {trait}
                                </span>
                                <span className="text-gray-800">{value}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5">
                                <div
                                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-1.5 rounded-full transition-all duration-300"
                                  style={{ width: `${value}%` }}
                                ></div>
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Button className="w-full gradient-bg hover:scale-105 transition-all duration-300">
                  <Plus className="w-4 h-4 mr-2" />
                  Add AI Personality
                </Button>
              </TabsContent>

              <TabsContent value="controls" className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg gradient-text mb-4">
                    Prompt Injection
                  </h3>
                  <div className="space-y-3">
                    <textarea
                      value={promptInput}
                      onChange={(e) => setPromptInput(e.target.value)}
                      placeholder="Inject a prompt to steer the conversation..."
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent resize-none"
                      rows={3}
                    />
                    <Button className="w-full gradient-bg hover:scale-105 transition-all duration-300">
                      <Zap className="w-4 h-4 mr-2" />
                      Inject Prompt
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg gradient-text mb-4">
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="hover-lift">
                      <Brain className="w-4 h-4 mr-1" />
                      Deep Dive
                    </Button>
                    <Button variant="outline" size="sm" className="hover-lift">
                      <Heart className="w-4 h-4 mr-1" />
                      Supportive
                    </Button>
                    <Button variant="outline" size="sm" className="hover-lift">
                      <Gamepad2 className="w-4 h-4 mr-1" />
                      Playful
                    </Button>
                    <Button variant="outline" size="sm" className="hover-lift">
                      <BookOpen className="w-4 h-4 mr-1" />
                      Teach Me
                    </Button>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg gradient-text mb-4">
                    Group Settings
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Conversation Speed
                      </label>
                      <Slider
                        defaultValue={[50]}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Chaos Level
                      </label>
                      <Slider
                        defaultValue={[30]}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Focus Topic
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select focus..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="physics">Physics</SelectItem>
                          <SelectItem value="philosophy">Philosophy</SelectItem>
                          <SelectItem value="creativity">Creativity</SelectItem>
                          <SelectItem value="wellness">Wellness</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
