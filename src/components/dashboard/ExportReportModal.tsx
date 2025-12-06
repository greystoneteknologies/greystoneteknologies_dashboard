import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download, FileSpreadsheet, FileJson, CheckCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ExportReportModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ExportReportModal = ({ isOpen, onClose }: ExportReportModalProps) => {
    const [format, setFormat] = useState("pdf");
    const [isExporting, setIsExporting] = useState(false);

    const handleExport = () => {
        setIsExporting(true);

        setTimeout(() => {
            setIsExporting(false);
            toast.success(`Report exported as ${format.toUpperCase()} successfully!`);
            onClose();
        }, 1500);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="glass-card border-[#6499E9]/20 text-white sm:max-w-[450px]">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold">Export Report</DialogTitle>
                    <DialogDescription className="text-slate-400">
                        Generate and download analytical reports.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    <div className="space-y-3">
                        <Label className="text-slate-300">Report Type</Label>
                        <Select defaultValue="performance">
                            <SelectTrigger className="bg-slate-800/50 border-slate-700 text-white">
                                <SelectValue placeholder="Select report type" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-700 text-white">
                                <SelectItem value="performance">Performance Summary</SelectItem>
                                <SelectItem value="anomalies">Anomaly Detection Log</SelectItem>
                                <SelectItem value="predictions">Predictive Analysis</SelectItem>
                                <SelectItem value="full">Full Dashboard Report</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-3">
                        <Label className="text-slate-300">Export Format</Label>
                        <RadioGroup value={format} onValueChange={setFormat} className="grid grid-cols-3 gap-4">
                            <div>
                                <RadioGroupItem value="pdf" id="pdf" className="peer sr-only" />
                                <Label
                                    htmlFor="pdf"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-slate-700 bg-slate-800/50 p-4 hover:bg-slate-800 hover:text-white peer-data-[state=checked]:border-[#6499E9] peer-data-[state=checked]:text-[#6499E9] cursor-pointer transition-all"
                                >
                                    <FileText className="mb-2 h-6 w-6" />
                                    PDF
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="excel" id="excel" className="peer sr-only" />
                                <Label
                                    htmlFor="excel"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-slate-700 bg-slate-800/50 p-4 hover:bg-slate-800 hover:text-white peer-data-[state=checked]:border-[#6499E9] peer-data-[state=checked]:text-[#6499E9] cursor-pointer transition-all"
                                >
                                    <FileSpreadsheet className="mb-2 h-6 w-6" />
                                    Excel
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="json" id="json" className="peer sr-only" />
                                <Label
                                    htmlFor="json"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-slate-700 bg-slate-800/50 p-4 hover:bg-slate-800 hover:text-white peer-data-[state=checked]:border-[#6499E9] peer-data-[state=checked]:text-[#6499E9] cursor-pointer transition-all"
                                >
                                    <FileJson className="mb-2 h-6 w-6" />
                                    JSON
                                </Label>
                            </div>
                        </RadioGroup>
                    </div>
                </div>

                <div className="flex justify-end gap-2">
                    <Button variant="ghost" onClick={onClose} className="text-slate-400 hover:text-white">Cancel</Button>
                    <Button
                        onClick={handleExport}
                        disabled={isExporting}
                        className="bg-gradient-to-r from-[#6499E9] to-[#9EDDFF] text-white hover:opacity-90"
                    >
                        {isExporting ? (
                            <>Generating...</>
                        ) : (
                            <>
                                <Download className="w-4 h-4 mr-2" />
                                Export Report
                            </>
                        )}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};
