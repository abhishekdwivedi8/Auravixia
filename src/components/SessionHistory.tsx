import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Clock, FileText, Activity, Download, Eye, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ReportActions } from "./ReportActions";

interface SessionHistoryProps {
  onBack: () => void;
}

interface SessionRecord {
  id: string;
  session_type: string;
  therapy_name: string;
  session_date: string;
  duration_minutes: number;
  status: string;
  report_generated: boolean;
  report_data: any;
  vitals_summary: any;
  notes: string;
}

export default function SessionHistory({ onBack }: SessionHistoryProps) {
  const [sessions, setSessions] = useState<SessionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState<SessionRecord | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchSessionHistory();
  }, []);

  const fetchSessionHistory = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("session_history")
        .select("*")
        .eq("user_id", user.id)
        .order("session_date", { ascending: false });

      if (error) throw error;
      setSessions(data || []);
    } catch (error) {
      console.error("Error fetching session history:", error);
      toast({
        title: "Error",
        description: "Failed to load session history",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getPatientName = () => {
    // Try to get patient name from session data or use default
    return "Patient";
  };

  const getReportType = (sessionType: string): string => {
    const typeMap: Record<string, string> = {
      vr_therapy: "vr-therapy",
      sound_therapy: "sound-therapy",
      light_therapy: "light-therapy",
      pain_management: "pain-management",
    };
    return typeMap[sessionType] || sessionType;
  };

  const getSessionData = (session: SessionRecord) => {
    // Extract session data from report_data or vitals_summary
    const reportData = session.report_data?.sessionData || {};
    const vitals = session.vitals_summary || {};
    
    return {
      duration: session.duration_minutes,
      therapyType: session.therapy_name,
      sessionDate: session.session_date,
      status: session.status,
      notes: session.notes,
      observations: reportData.observations || session.notes || "Session completed successfully.",
      recommendations: reportData.recommendations || "Continue with prescribed therapy protocol.",
      // VR Therapy specific
      phobiaType: reportData.phobiaType || vitals.phobia_type,
      level: reportData.level || vitals.level,
      avgHeartRate: reportData.avgHeartRate || vitals.avg_heart_rate,
      maxHeartRate: reportData.maxHeartRate || vitals.max_heart_rate,
      avgAnxiety: reportData.avgAnxiety || vitals.avg_anxiety,
      // Light Therapy specific
      wavelength: reportData.wavelength || vitals.wavelength,
      concern: reportData.concern || vitals.concern,
      skinAnalysis: reportData.skinAnalysis || vitals.skin_analysis,
      analyzedImageUrl: reportData.analyzedImageUrl || vitals.analyzed_image_url,
      // Sound Therapy specific
      modality: reportData.modality || session.therapy_name,
      trackTitle: reportData.trackTitle || reportData.track,
      ...reportData,
      ...vitals
    };
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "interrupted":
        return "bg-yellow-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getTherapyTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      vr_therapy: "VR Therapy",
      sound_therapy: "Sound Therapy",
      light_therapy: "Light Therapy",
      pain_management: "Pain Management",
    };
    return labels[type] || type;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">Loading session history...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button onClick={onBack} variant="outline" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Session History
              </h1>
              <p className="text-muted-foreground mt-1">
                Track all your therapy sessions at ALH
              </p>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{sessions.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {sessions.filter((s) => s.status === "completed").length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Duration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {Math.round(
                  sessions.reduce((sum, s) => sum + (s.duration_minutes || 0), 0) / 60
                )}h
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Reports Generated
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {sessions.filter((s) => s.report_generated).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sessions Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Sessions</CardTitle>
            <CardDescription>Complete history of your therapy sessions</CardDescription>
          </CardHeader>
          <CardContent>
            {sessions.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No sessions recorded yet</p>
                <p className="text-sm mt-2">Start a therapy session to see your history</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Therapy Type</TableHead>
                    <TableHead>Therapy Name</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Report</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sessions.map((session) => (
                    <TableRow key={session.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <div>{format(new Date(session.session_date), "MMM dd, yyyy")}</div>
                            <div className="text-xs text-muted-foreground">
                              {format(new Date(session.session_date), "hh:mm a")}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{getTherapyTypeLabel(session.session_type)}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{session.therapy_name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {session.duration_minutes || 0} min
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(session.status)}>
                          {session.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {session.report_generated ? (
                          <Badge variant="secondary">
                            <FileText className="h-3 w-3 mr-1" />
                            Available
                          </Badge>
                        ) : (
                          <Badge variant="outline">Not Generated</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setSelectedSession(session)}
                          >
                            <FileText className="h-4 w-4 mr-1" />
                            View Report
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Report Viewer Dialog */}
        {selectedSession && (
          <Card className="fixed inset-0 z-50 m-4 md:m-8 overflow-auto bg-background shadow-2xl">
            <CardHeader className="border-b sticky top-0 bg-background z-10">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">Medical Report</CardTitle>
                  <CardDescription>
                    {selectedSession.therapy_name} - {format(new Date(selectedSession.session_date), "MMM dd, yyyy")}
                  </CardDescription>
                </div>
                <Button onClick={() => setSelectedSession(null)} variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to History
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {/* Session Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Session Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Date</div>
                        <div className="font-medium">
                          {format(new Date(selectedSession.session_date), "MMM dd, yyyy")}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Time</div>
                        <div className="font-medium">
                          {format(new Date(selectedSession.session_date), "hh:mm a")}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Duration</div>
                        <div className="font-medium">{selectedSession.duration_minutes} minutes</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Status</div>
                        <Badge className={getStatusColor(selectedSession.status)}>
                          {selectedSession.status}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Report Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Generate Medical-Grade Report</CardTitle>
                    <CardDescription>
                      View, download, or email a comprehensive clinical report for this session
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ReportActions
                      reportType={getReportType(selectedSession.session_type)}
                      sessionData={getSessionData(selectedSession)}
                      patientName={getPatientName()}
                      onReportGenerated={() => {
                        toast({
                          title: "✅ Report Generated",
                          description: "Medical report has been generated successfully",
                        });
                      }}
                    />
                  </CardContent>
                </Card>

                {/* Session Notes */}
                {selectedSession.notes && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Session Notes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                        {selectedSession.notes}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {/* Vitals Summary */}
                {selectedSession.vitals_summary && Object.keys(selectedSession.vitals_summary).length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Vitals Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {Object.entries(selectedSession.vitals_summary).map(([key, value]) => (
                          <div key={key}>
                            <div className="text-sm text-muted-foreground capitalize">
                              {key.replace(/_/g, " ")}
                            </div>
                            <div className="font-medium">{String(value)}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
