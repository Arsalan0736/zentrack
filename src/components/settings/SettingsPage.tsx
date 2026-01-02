"use client";

import { User, Bell, Sliders, Download, Trash2, Save } from "lucide-react";

export function SettingsPage() {
    return (
        <div className="max-w-4xl mx-auto p-4 md:p-6">
            <div className="mb-6 md:mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Settings</h1>
                <p className="text-sm md:text-base text-slate-500 mt-1">Manage your account and application preferences</p>
            </div>

            <div className="space-y-6">
                {/* Profile Information */}
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <User className="text-slate-400" size={20} />
                        <h2 className="text-base md:text-lg font-bold text-slate-800">Profile Information</h2>
                    </div>
                    <p className="text-xs md:text-sm text-slate-500 mb-6 -mt-4 ml-8">Your account information from your authentication provider</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-slate-700 mb-1">First Name</label>
                            <input type="text" defaultValue="af" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-slate-600 outline-none focus:border-indigo-500 transition-colors text-sm md:text-base" />
                        </div>
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-slate-700 mb-1">Last Name</label>
                            <input type="text" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-slate-600 outline-none focus:border-indigo-500 transition-colors text-sm md:text-base" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs md:text-sm font-medium text-slate-700 mb-1">Email Address</label>
                        <input type="email" defaultValue="wiflk25408@cameltok.com" className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-slate-600 outline-none focus:border-indigo-500 transition-colors text-sm md:text-base" />
                    </div>

                    <p className="text-xs text-slate-400 mt-4">To update your profile information, please visit your account settings in your authentication provider.</p>
                </div>

                {/* Notifications */}
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <Bell className="text-slate-400" size={20} />
                        <h2 className="text-base md:text-lg font-bold text-slate-800">Notifications</h2>
                    </div>
                    <p className="text-xs md:text-sm text-slate-500 mb-6 -mt-4 ml-8">Configure when and how you receive notifications</p>

                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="font-medium text-slate-800 text-sm md:text-base">Daily Reminders</div>
                                <div className="text-xs md:text-sm text-slate-500">Get reminded to complete your habits</div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="font-medium text-slate-800 text-sm md:text-base">Weekly Reports</div>
                                <div className="text-xs md:text-sm text-slate-500">Receive weekly progress summaries</div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="font-medium text-slate-800 text-sm md:text-base">Achievement Notifications</div>
                                <div className="text-xs md:text-sm text-slate-500">Get notified about streaks and milestones</div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <Sliders className="text-slate-400" size={20} />
                        <h2 className="text-base md:text-lg font-bold text-slate-800">Preferences</h2>
                    </div>
                    <p className="text-xs md:text-sm text-slate-500 mb-6 -mt-4 ml-8">Customize your app experience</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-slate-700 mb-1">Start Week On</label>
                            <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-slate-600 outline-none focus:border-indigo-500 transition-colors appearance-none text-sm md:text-base">
                                <option>Monday</option>
                                <option>Sunday</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-slate-700 mb-1">Theme</label>
                            <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-slate-600 outline-none focus:border-indigo-500 transition-colors appearance-none text-sm md:text-base">
                                <option>Light</option>
                                <option>Dark</option>
                                <option>System</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs md:text-sm font-medium text-slate-700 mb-1">Timezone</label>
                            <select className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-slate-600 outline-none focus:border-indigo-500 transition-colors appearance-none text-sm md:text-base">
                                <option>Auto-detect</option>
                                <option>UTC</option>
                                <option>EST</option>
                                <option>PST</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Data Management */}
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <Download className="text-slate-400" size={20} />
                        <h2 className="text-base md:text-lg font-bold text-slate-800">Data Management</h2>
                    </div>
                    <p className="text-xs md:text-sm text-slate-500 mb-6 -mt-4 ml-8">Export or delete your data</p>

                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-gray-100 rounded-xl gap-4">
                            <div>
                                <div className="font-medium text-slate-800 text-sm md:text-base">Export Data</div>
                                <div className="text-xs md:text-sm text-slate-500">Download all your habit data</div>
                            </div>
                            <button className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-slate-600 hover:bg-gray-50 transition-colors font-medium text-sm md:text-base w-full sm:w-auto">
                                <Download size={16} />
                                Export
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-red-100 bg-red-50 rounded-xl gap-4">
                            <div>
                                <div className="font-medium text-red-700 text-sm md:text-base">Delete Account</div>
                                <div className="text-xs md:text-sm text-red-500">Permanently delete your account and all data</div>
                            </div>
                            <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm md:text-base w-full sm:w-auto">
                                <Trash2 size={16} />
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end mt-8">
                <button className="bg-indigo-600 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 active:scale-95 w-full md:w-auto">
                    <Save size={18} />
                    Save Changes
                </button>
            </div>
        </div>
    );
}
