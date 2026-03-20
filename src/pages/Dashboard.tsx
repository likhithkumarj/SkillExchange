import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import {
  Briefcase,
  UserPen,
  Plus,
  Wallet,
  Star,
  Clock,
  CheckCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";

const Dashboard = () => {
  const [stats, setStats] = useState([
    { label: "Jobs Posted", value: "0", icon: Briefcase },
    { label: "Jobs Completed", value: "0", icon: CheckCircle },
    { label: "Wallet Balance", value: "₹0", icon: Wallet },
    { label: "Avg Rating", value: "0", icon: Star },
  ]);
  
  const [myJobs, setMyJobs] = useState<any[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // 🔥 Get logged-in user
  const getUser = async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
      console.error("User fetch error:", error);
      return null;
    }
    return data.user;
  };
  
  // 🔥 Fetch jobs posted by user
  const fetchMyJobs = async (userId: string) => {
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
  
    console.log("My Jobs:", data);
    console.log("Error:", error);
  
    if (!error && data) {
      setMyJobs(data);
    }
  };
  
  // 🔥 Fetch applied jobs
  const fetchAppliedJobs = async (userId: string) => {
    const { data, error } = await supabase
      .from("applications")
      .select(`
        id,
        status,
        jobs (
          id,
          title,
          budget
        )
      `)
      .eq("freelancer_id", userId);
  
    console.log("Applied Jobs:", data);
  
    if (!error && data) {
      const formatted = data.map((item: any) => ({
        id: item.jobs?.id,
        title: item.jobs?.title,
        budget: item.jobs?.budget,
        status: item.status,
      }));
  
      setAppliedJobs(formatted);
    }
  };
  
  // 🔥 Fetch stats
  const fetchStats = async (userId: string) => {
    const { count: posted } = await supabase
      .from("jobs")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId);
  
    const { count: completed } = await supabase
      .from("jobs")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId)
      .eq("status", "completed");
  
    // temporary values
    const wallet = 0;
    const rating = 4.8;
  
    setStats([
      { label: "Jobs Posted", value: String(posted || 0), icon: Briefcase },
      { label: "Jobs Completed", value: String(completed || 0), icon: CheckCircle },
      { label: "Wallet Balance", value: `₹${wallet}`, icon: Wallet },
      { label: "Avg Rating", value: String(rating), icon: Star },
    ]);
  };
  
  // 🔥 Load everything
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
  
      const user = await getUser();
  
      if (!user) {
        console.log("No user found");
        setLoading(false);
        return;
      }
  
  
      await Promise.all([
        fetchMyJobs(user.id),
        fetchAppliedJobs(user.id),
        fetchStats(user.id),
      ]);
  
      setLoading(false);
    };
  
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-10">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="mt-1 text-muted-foreground">
              Welcome back 👋
            </p>
          </div>

          <Button asChild>
            <Link to="/post-job" className="gap-2">
              <Plus className="h-4 w-4" />
              Post a Job
            </Link>
          </Button>
          
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2.5">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <p className="mt-10 text-center text-muted-foreground">
            Loading dashboard...
          </p>
        )}

        {!loading && (
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* My Jobs */}
            <div>
              <h2 className="mb-4 text-xl font-semibold">
                My Posted Jobs
              </h2>

              {myJobs.length === 0 ? (
                <p className="text-muted-foreground">
                  No jobs posted yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {myJobs.map((job) => (
                    <Link
                      key={job.id}
                      to={`/job/${job.id}`}
                      className="flex items-center justify-between rounded-xl border p-5 hover:shadow-md"
                    >
                      <div>
                        <h3 className="font-semibold">{job.title}</h3>
                        <div className="text-sm text-muted-foreground mt-1">
                          ₹{job.budget} • {job.applications_count || 0} applications
                        </div>
                      </div>

                      <Badge
                        className={
                          job.status === "open"
                            ? "bg-green-100 text-green-700"
                            : "bg-muted text-grey"
                        }
                      >
                        {job.status}
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Applied Jobs */}
            <div>
              <h2 className="mb-4 text-xl font-semibold">
                Applied Jobs
              </h2>

              {appliedJobs.length === 0 ? (
                <p className="text-muted-foreground">
                  No applications yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {appliedJobs.map((job) => (
                    <Link
                      key={job.id}
                      to={`/job/${job.id}`}
                      className="flex items-center justify-between rounded-xl border p-5 hover:shadow-md"
                    >
                      <div>
                        <h3 className="font-semibold">{job.title}</h3>
                        <p className="text-sm text-primary">
                          ₹{job.budget}
                        </p>
                      </div>

                      <Badge
                        className={
                          job.status === "accepted"
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                        }
                      >
                        <Clock className="mr-1 h-3 w-3" />
                        {job.status}
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;