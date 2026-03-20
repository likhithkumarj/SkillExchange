import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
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
  postedDate: string;
  poster_name: string;
};

const BrowseJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("open");
  const [minBudget, setMinBudget] = useState("0");
  const [maxBudget, setMaxBudget] = useState("100000");

  // 🔥 Fetch jobs from Supabase
  const fetchJobs = async () => {
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching jobs:", error);
      return;
    }

    const formatted: Job[] = data.map((job) => ({
      id: job.id,
      title: job.title,
      description: job.description,
      budget: job.budget,
      status: job.status,
      postedDate: new Date(job.created_at).toLocaleDateString(),
      poster_name: job.poster_name,
    }));

    setJobs(formatted);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // 🔍 Filtering
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || job.status === statusFilter;

    const matchesBudget =
      job.budget >= Number(minBudget) &&
      job.budget <= Number(maxBudget);

    return matchesSearch && matchesStatus && matchesBudget;
  });

  const clearFilters = () => {
    setStatusFilter("open");
    setMinBudget("0");
    setMaxBudget("10000");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-10">
        <h1 className="text-3xl font-bold text-foreground">Browse Jobs</h1>
        <p className="mt-2 text-muted-foreground">
          Find the perfect job that matches your skills
        </p>

        {/* 🔍 Search */}
        <div className="relative mt-8">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search jobs by title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[280px_1fr]">
          {/* 🎛 Filters */}
          <aside className="rounded-xl border border-border bg-card p-6 shadow-sm h-fit">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Filters
            </h3>

            <div className="space-y-5">
              <div>
                <Label>Status</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Min Budget (₹)</Label>
                <Input
                  type="number"
                  value={minBudget}
                  onChange={(e) => setMinBudget(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label>Max Budget (₹)</Label>
                <Input
                  type="number"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <Button variant="outline" className="w-full" onClick={clearFilters}>
                Clear All
              </Button>
            </div>
          </aside>

          {/* 💼 Jobs */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Link
                to={`/job/${job.id}`}
                key={job.id}
                className="block rounded-xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground">
                      {job.title}
                    </h3>

                    <p className="mt-2 text-sm text-muted-foreground">
                      {job.description}
                    </p>

                    {/* 👤 poster */}
                    <p className="mt-2 text-xs text-muted-foreground">
                      Posted by {job.poster_name}
                    </p>
                  </div>

                  <Badge className="bg-green-100 text-green-700 shrink-0">
                    {job.status}
                  </Badge>
                </div>

                <div className="mt-4 flex justify-between items-center">
                  <span className="text-lg font-bold text-primary">
                    ₹{job.budget}
                  </span>

                  <span className="text-sm text-muted-foreground">
                    Posted {job.postedDate}
                  </span>
                </div>
              </Link>
            ))}

            {filteredJobs.length === 0 && (
              <div className="py-16 text-center text-muted-foreground">
                No jobs found matching your criteria.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseJobs;