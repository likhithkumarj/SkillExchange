import { useEffect, useState } from "react";
import { User, Mail, BookOpen, Code2, Palette, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import { supabase } from "../supabaseClient";

const Profile = () => {
  const { toast } = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    bio: "",
    university: "",
    role: "",
  });

  const [skills, setSkills] = useState<any[]>([]);
  const [newSkill, setNewSkill] = useState("");

  // 🔹 Fetch profile + skills
  useEffect(() => {
    const init = async () => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) return;

      const uid = userData.user.id;
      setUserId(uid);

      // PROFILE
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", uid)
        .single();

      if (data) {
        setProfile({
          name: data.name || "",
          email: data.email || userData.user.email || "",
          bio: data.bio || "",
          university: data.university || "",
          role: data.role || "",
        });
      } else {
        await supabase.from("profiles").insert({
          id: uid,
          email: userData.user.email,
          name: "New User",
        });
      }

      fetchSkills(uid);
    };

    init();
  }, []);

  // 🔹 Fetch skills
  const fetchSkills = async (uid: string) => {
    const { data } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", uid);

    if (data) setSkills(data);
  };

  // 🔹 Save profile
  const handleSave = async () => {
    if (!userId) return;

    const { error } = await supabase.from("profiles").upsert({
      id: userId,
      ...profile,
    });

    if (error) {
      toast({ title: "Error", description: error.message });
    } else {
      toast({ title: "Saved", description: "Profile updated 🚀" });
      setIsEditing(false);
    }
  };

  // 🔹 Add skill
  const handleAddSkill = async () => {
    if (!newSkill || !userId) return;

    await supabase.from("skills").insert({
      user_id: userId,
      skill_name: newSkill,
      proficiency: "Intermediate",
      experience: 1,
    });

    setNewSkill("");
    fetchSkills(userId);
  };

  // 🔹 Delete skill
  const handleDeleteSkill = async (id: string) => {
    await supabase.from("skills").delete().eq("id", id);
    fetchSkills(userId!);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container max-w-3xl py-10">
        <div className="rounded-xl border bg-card shadow-sm">

          {/* Header */}
          <div className="relative h-32 rounded-t-xl bg-gradient-to-r from-primary to-primary/70">
            <div className="absolute -bottom-12 left-8">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 bg-secondary">
                <User className="h-12 w-12 text-primary" />
              </div>
            </div>
          </div>

          <div className="px-8 pb-8 pt-16">

            {/* Top */}
            <div className="flex justify-between">
              <div>
                {isEditing ? (
                  <Input
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    className="mb-2 text-xl font-bold"
                  />
                ) : (
                  <h1 className="text-2xl font-bold">{profile.name}</h1>
                )}

                {/* ROLE */}
                {isEditing ? (
                  <Input
                    placeholder="Role"
                    value={profile.role}
                    onChange={(e) =>
                      setProfile({ ...profile, role: e.target.value })
                    }
                    className="mt-2"
                  />
                ) : (
                  <p className="text-sm text-muted-foreground">
                    {profile.role}
                  </p>
                )}

                <div className="mt-2 flex gap-4 text-sm text-muted-foreground">
                  <span className="flex gap-1.5">
                    <Mail className="h-4 w-4" />
                    {profile.email}
                  </span>

                  <span className="flex gap-1.5">
                    <BookOpen className="h-4 w-4" />
                    {isEditing ? (
                      <Input
                        value={profile.university}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            university: e.target.value,
                          })
                        }
                      />
                    ) : (
                      profile.university
                    )}
                  </span>
                </div>
              </div>

              {isEditing ? (
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSave}>Save</Button>
                  <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit className="h-4 w-4" /> Edit
                </Button>
              )}
            </div>

            {/* BIO */}
            <div className="mt-6">
              <h2 className="text-sm font-semibold">About</h2>
              {isEditing ? (
                <Textarea
                  value={profile.bio}
                  onChange={(e) =>
                    setProfile({ ...profile, bio: e.target.value })
                  }
                />
              ) : (
                <p className="text-sm text-muted-foreground mt-2">
                  {profile.bio}
                </p>
              )}
            </div>

            {/* SKILLS */}
            <div className="mt-6">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-semibold">Skills</h2>

                {isEditing && (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add skill"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                    />
                    <Button size="sm" onClick={handleAddSkill}>
                      Add
                    </Button>
                  </div>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill.id} className="gap-1.5">
                    {["React", "TypeScript", "Python"].includes(skill.skill_name) ? (
                      <Code2 className="h-3 w-3" />
                    ) : (
                      <Palette className="h-3 w-3" />
                    )}

                    {skill.skill_name}

                    {isEditing && (
                      <button
                        onClick={() => handleDeleteSkill(skill.id)}
                        className="ml-1 text-red-500"
                      >
                        ✕
                      </button>
                    )}
                  </Badge>
                ))}
              </div>
            </div>

            {/* REVIEWS */}
            <div className="mt-8">
              <h2 className="text-sm font-semibold">Reviews</h2>

              <div className="mt-3 space-y-3">
                {[
                  {
                    name: "Priya M.",
                    text: "Super smooth experience 🔥",
                    rating: 5,
                  },
                  {
                    name: "Rahul S.",
                    text: "Good communication and delivery.",
                    rating: 4,
                  },
                  {
                    name: "Ananya K.",
                    text: "Clean UI work, loved it!",
                    rating: 5,
                  },
                ].map((r, i) => (
                  <div key={i} className="border p-3 rounded-lg">
                    <div className="flex justify-between">
                      <span>{r.name}</span>
                      <span>{"★".repeat(r.rating)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;