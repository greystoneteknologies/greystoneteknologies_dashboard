import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, FileText, Database, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface DataUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const DataUploadModal = ({ isOpen, onClose }: DataUploadModalProps) => {
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const handleUpload = () => {
        setIsUploading(true);
        setUploadProgress(0);

        // Simulate upload
        const interval = setInterval(() => {
            setUploadProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsUploading(false);
                    toast.success("Dataset uploaded successfully!");
                    onClose();
                    return 100;
                }
                return prev + 10;
            });
        }, 300);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="glass-card border-[#6499E9]/20 text-white sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold">Upload Dataset</DialogTitle>
                    <DialogDescription className="text-slate-400">
                        Import your data from CSV, Excel, or connect via API.
                    </DialogDescription>
                </DialogHeader>

                <Tabs defaultValue="file" className="w-full mt-4">
                    <TabsList className="grid w-full grid-cols-2 bg-slate-800/50">
                        <TabsTrigger value="file" className="data-[state=active]:bg-[#6499E9]/20 data-[state=active]:text-[#9EDDFF]">File Upload</TabsTrigger>
                        <TabsTrigger value="api" className="data-[state=active]:bg-[#6499E9]/20 data-[state=active]:text-[#9EDDFF]">API Connection</TabsTrigger>
                    </TabsList>

                    <TabsContent value="file" className="space-y-4 mt-4">
                        <div className="border-2 border-dashed border-[#6499E9]/30 rounded-lg p-8 text-center hover:border-[#6499E9]/50 transition-colors bg-[#6499E9]/5 cursor-pointer">
                            <div className="flex flex-col items-center gap-2">
                                <div className="p-3 rounded-full bg-[#6499E9]/10 text-[#6499E9]">
                                    <Upload className="w-6 h-6" />
                                </div>
                                <p className="font-medium text-slate-200">Click to upload or drag and drop</p>
                                <p className="text-sm text-slate-400">CSV, Excel, or JSON (max 50MB)</p>
                            </div>
                        </div>

                        {isUploading && (
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-slate-400">
                                    <span>Uploading...</span>
                                    <span>{uploadProgress}%</span>
                                </div>
                                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-[#6499E9] to-[#9EDDFF] transition-all duration-300"
                                        style={{ width: `${uploadProgress}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="flex justify-end gap-2 mt-4">
                            <Button variant="ghost" onClick={onClose} className="text-slate-400 hover:text-white">Cancel</Button>
                            <Button
                                onClick={handleUpload}
                                disabled={isUploading}
                                className="bg-gradient-to-r from-[#6499E9] to-[#9EDDFF] text-white hover:opacity-90"
                            >
                                {isUploading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Upload className="w-4 h-4 mr-2" />}
                                Upload File
                            </Button>
                        </div>
                    </TabsContent>

                    <TabsContent value="api" className="space-y-4 mt-4">
                        <div className="space-y-3">
                            <div className="space-y-1">
                                <Label className="text-slate-300">API Endpoint URL</Label>
                                <Input placeholder="https://api.example.com/v1/data" className="bg-slate-800/50 border-slate-700 text-white" />
                            </div>
                            <div className="space-y-1">
                                <Label className="text-slate-300">API Key</Label>
                                <Input type="password" placeholder="sk_..." className="bg-slate-800/50 border-slate-700 text-white" />
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 mt-6">
                            <Button variant="ghost" onClick={onClose} className="text-slate-400 hover:text-white">Cancel</Button>
                            <Button onClick={handleUpload} className="bg-gradient-to-r from-[#6499E9] to-[#9EDDFF] text-white hover:opacity-90">
                                <Database className="w-4 h-4 mr-2" />
                                Connect
                            </Button>
                        </div>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    );
};
