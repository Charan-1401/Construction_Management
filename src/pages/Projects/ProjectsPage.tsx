import { useState } from "react";
import { Card, Badge, Button, Progress, Modal } from "@/components/ui";
import { Plus, MapPin, FolderOpen, Calendar, Loader2 } from "lucide-react";
import { useProjects, useCreateProject } from "@/api/hooks";
import { formatDate, cn } from "@/lib/utils";

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const { data, isLoading } = useProjects();
  const projects = data?.results ?? [];
  const createMut = useCreateProject();

  const project = projects.find((p) => p.id === selectedProject);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Projects</h1>
          <p className="text-sm text-text-secondary">Manage highway and infrastructure projects</p>
        </div>
        <Button size="sm" onClick={() => setShowModal(true)}><Plus className="h-4 w-4" /> New Project</Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((proj) => (
            <Card key={proj.id} hover onClick={() => setSelectedProject(proj.id === selectedProject ? null : proj.id)} className={cn(selectedProject === proj.id && "ring-2 ring-primary/20")}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-3"><FolderOpen className="h-5 w-5 text-primary" /></div>
                  <div><h3 className="font-semibold text-text">{proj.name}</h3><p className="text-xs text-text-secondary">{proj.code}</p></div>
                </div>
                <Badge variant={proj.status as any} />
              </div>
              <p className="mt-3 text-sm text-text-secondary line-clamp-2">{proj.description}</p>
              <div className="mt-4"><Progress value={proj.progress ?? 0} showLabel /></div>
              <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                <div className="rounded-lg bg-surface p-2"><p className="text-lg font-bold text-text">{proj.work_zones_count ?? 0}</p><p className="text-[10px] text-text-secondary">Work Zones</p></div>
                <div className="rounded-lg bg-surface p-2"><p className="text-lg font-bold text-text">{proj.tickets_count ?? 0}</p><p className="text-[10px] text-text-secondary">Tickets</p></div>
                <div className="rounded-lg bg-surface p-2"><p className="text-lg font-bold text-text">{proj.progress ?? 0}%</p><p className="text-[10px] text-text-secondary">Complete</p></div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-text-secondary"><MapPin className="h-3 w-3" />{proj.location}</div>
              <div className="mt-1 flex items-center gap-2 text-xs text-text-secondary"><Calendar className="h-3 w-3" />{formatDate(proj.start_date)} {proj.end_date ? `- ${formatDate(proj.end_date)}` : "- Ongoing"}</div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="New Project" size="lg">
        <div className="space-y-4">
          <div><label className="mb-1.5 block text-sm font-medium text-text">Project Name</label><input className="h-10 w-full rounded-lg border border-border px-3 text-sm" placeholder="e.g., NH44 Highway Expansion" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-text">Description</label><textarea className="min-h-[80px] w-full rounded-lg border border-border px-3 py-2 text-sm resize-none" placeholder="Project description..." /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="mb-1.5 block text-sm font-medium text-text">Start Date</label><input type="date" className="h-10 w-full rounded-lg border border-border px-3 text-sm" /></div>
            <div><label className="mb-1.5 block text-sm font-medium text-text">End Date</label><input type="date" className="h-10 w-full rounded-lg border border-border px-3 text-sm" /></div>
          </div>
          <div className="flex justify-end gap-2"><Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button><Button onClick={() => setShowModal(false)}>Create Project</Button></div>
        </div>
      </Modal>
    </div>
  );
}
