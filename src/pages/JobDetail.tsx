import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import { supabase } from "../supabaseClient";

type Job = {
  id: string;
  title: string;
  description: string;
  budget: number;
  status: string;
  created_at: string;
  poster_name: string;
  skills: string[];
  user_id: string;
};

const JobDetail = () => {
  const { id } = useParams<{ id: string }>();

  const [job, setJob] = useState<Job | null>(null);
  const [user, setUser] = useState<any>(null);
  const [proposal, setProposal] = useState("");
  const [applying, setApplying] = useState(false);

  const [applications, setApplications] = useState<any[]>([]);
  const [applicationsCount, setApplicationsCount] = useState(0);

  // ✅ get user
  const getUser = async () => {
    const { data } = await supabase.auth.getUser();
    setUser(data.user);
  };

  // ✅ fetch job + applications
  const load = async () => {
    const { data: userData } = await supabase.auth.getUser();
    const currentUser = userData.user;
    setUser(currentUser);

    if (!id) return;

    const { data: jobData } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", id)
      .single();

    if (jobData) {
      setJob(jobData);

      // count
      const { count } = await supabase
        .from("applications")
        .select("*", { count: "exact", head: true })
        .eq("job_id", jobData.id);

      setApplicationsCount(count || 0);

      // owner → fetch full list
      if (currentUser && jobData.user_id === currentUser.id) {
        const { data } = await supabase
          .from("applications")
          .select(`
            id,
            status,
            Proposal_text,
            created_at,
            profiles (
              name
            )
          `)
          .eq("job_id", jobData.id)
          .order("created_at", { ascending: false });

        setApplications(data || []);
      }
    }
  };

  // ✅ close job
  const handleCloseJob = async () => {
    if (!job) return;

    await supabase
      .from("jobs")
      .update({ status: "closed" })
      .eq("id", job.id);

    setJob((prev: any) => ({ ...prev, status: "closed" }));
  };

  // ✅ apply
  const handleApply = async () => {
    if (!user || !job) return;

    if (!proposal.trim()) {
      alert("Write proposal");
      return;
    }

    setApplying(true);

    await supabase.from("applications").insert([
      {
        job_id: job.id,
        freelancer_id: user.id,
        Proposal_text: proposal,
      },
    ]);

    setProposal("");
    setApplying(false);
    load();
  };

  // ✅ ACCEPT
  const handleAccept = async (appId: string) => {
    await supabase
      .from("applications")
      .update({ status: "accepted" })
      .eq("id", appId);

    load();
  };

  // ✅ REJECT
  const handleReject = async (appId: string) => {
    await supabase
      .from("applications")
      .update({ status: "rejected" })
      .eq("id", appId);

    load();
  };

  useEffect(() => {
    load();
  }, [id]);

  if (!job) return <div className="p-10">Loading...</div>;

  const isOwner = user && job.user_id === user.id;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-10">
        <Link to="/browse" className="mb-6 inline-flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>

        <div className="grid gap-8 md:grid-cols-[1fr_320px]">
          {/* LEFT */}
          <div className="space-y-6">
            <div className="rounded-xl border p-8">
            <div className="flex justify-between">
                <h1 className="text-2xl font-bold">{job.title}</h1>

                <Badge className="bg-green-100 text-green-700">
                  {job.status}
                </Badge>
              </div>

              {/* Meta */}
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {job.poster_name}
                </span>

                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {new Date(job.created_at).toLocaleDateString()}
                </span>

                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  Deadline: Flexible
                </span>
              </div>

              {/* Description */}
              <div className="mt-6">
                <h2 className="font-semibold">Description</h2>
                <p className="mt-2 text-muted-foreground">
                  {job.description}
                </p>
              </div>
            </div>

            {/* 🔥 APPLICATIONS */}
            <div className="rounded-xl border p-6">
              <h2 className="font-semibold">
                Applications ({applicationsCount})
              </h2>

              {isOwner ? (
                applications.length === 0 ? (
                  <p className="mt-3">No applications</p>
                ) : (
                  <div className="mt-4 space-y-4">
                    {applications.map((app) => (
                      <div key={app.id} className="border p-4 rounded">
                        <div className="font-medium">
                          {app.profiles?.name || "Freelancer"}
                        </div>

                        <div className="mt-1 text-sm">
                          {app.Proposal_text}
                        </div>

                        <Badge className={
                          app.status === "accepted"
                            ? "bg-green-100 text-green-700 mt-3"
                            : "bg-amber-100 text-amber-700 mt-3"
                        }>
                          {app.status}
                        </Badge>

                        {/* 🔥 ACCEPT / REJECT */}
                        {app.status === "pending" && (
                          <div className="mt-3 flex gap-2">
                            <Button
                              onClick={() => handleAccept(app.id)}
                              className="bg-green-600 text-white"
                            >
                              Accept
                            </Button>

                            <Button
                              onClick={() => handleReject(app.id)}
                              variant="destructive"
                            >
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <p className="mt-3 text-muted-foreground">
                  {applicationsCount} people applied
                </p>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div className="rounded-xl border p-6">
              <p className="text-xl font-bold">₹{job.budget}</p>

              {isOwner ? (
                <Button
                  className="mt-4 w-full"
                  onClick={handleCloseJob}
                >
                  Close Job
                </Button>
              ) : (
                <>
                  <textarea
                    className="mt-4 w-full border p-3 rounded"
                    placeholder="Write proposal..."
                    value={proposal}
                    onChange={(e) => setProposal(e.target.value)}
                  />

                  <Button
                    className="mt-4 w-full"
                    onClick={handleApply}
                    disabled={applying}
                  >
                    {applying ? "Applying..." : "Apply Now"}
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;