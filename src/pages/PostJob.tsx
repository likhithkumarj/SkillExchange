import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { supabase } from "../supabaseClient";

const PostJob = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [category, setCategory] = useState("");
  const [skills, setSkills] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      // get logged in user
      const { data: { user } } = await supabase.auth.getUser();
  
      if (!user) {
        toast({ title: "Error", description: "You must be logged in" });
        return;
      }
  
      // get user's name from profiles table
      const { data: profile } = await supabase
        .from("profiles")
        .select("name")
        .eq("id", user.id)
        .single();
  
      const { error } = await supabase.from("jobs").insert([
        {
          user_id: user.id,
          title,
          description,
          budget: parseInt(budget),
          category,
          skills: skills.split(",").map(s => s.trim()),
          status: "open",
          poster_name: profile?.name || "Anonymous", // 👈 added
        }
      ]);
  
      if (error) throw error;
  
      toast({
        title: "Job posted!",
        description: "Your job has been listed successfully.",
      });
  
      navigate("/dashboard");
  
    } catch (err: any) {
      toast({
        title: "Error posting job",
        description: err.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container max-w-2xl py-10">
        <h1 className="text-3xl font-bold text-foreground">Post a New Job</h1>
        <p className="mt-2 text-muted-foreground">Describe what you need and find the right student for the job</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-xl border border-border bg-card p-8 shadow-sm">
          <div>
            <Label htmlFor="title">Job Title</Label>
            <Input
              id="title"
              placeholder="e.g. Design a Logo for My Startup"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1.5"
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe the job in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 min-h-[120px]"
              required
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <Label htmlFor="budget">Budget (₹)</Label>
              <Input
                id="budget"
                type="number"
                placeholder="500"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="programming">Programming</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="tutoring">Tutoring</SelectItem>
                  <SelectItem value="video-editing">Video Editing</SelectItem>
                  <SelectItem value="writing">Writing</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="skills">Required Skills</Label>
            <Input
              id="skills"
              placeholder="e.g. React, Figma, Photoshop (comma separated)"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="mt-1.5"
            />
          </div>

          <div className="flex gap-4 pt-2">
            <Button type="submit" size="lg">Post Job</Button>
            <Button type="button" variant="outline" size="lg" onClick={() => navigate(-1)}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
