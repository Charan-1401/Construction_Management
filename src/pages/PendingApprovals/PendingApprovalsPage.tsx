import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button, Card, Badge, EmptyState, Loader } from "@/components/ui";
import { useToast } from "@/store/ToastContext";
import { apiGetPendingUsers, apiApproveUser, apiRejectUser } from "@/api/hooks";
import type { User } from "@/types";
import { Check, X, UserCheck, Clock } from "lucide-react";

export default function PendingApprovalsPage() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [processingId, setProcessingId] = useState<number | null>(null);

  const { data: pendingUsers, isLoading } = useQuery({
    queryKey: ["pendingUsers"],
    queryFn: async () => {
      const { data } = await apiGetPendingUsers();
      return data;
    },
  });

  const approveMutation = useMutation({
    mutationFn: apiApproveUser,
    onMutate: (id) => setProcessingId(id),
    onSuccess: (_, id) => {
      toast("success", "User approved successfully");
      queryClient.invalidateQueries({ queryKey: ["pendingUsers"] });
      setProcessingId(null);
    },
    onError: () => {
      toast("error", "Failed to approve user");
      setProcessingId(null);
    },
  });

  const rejectMutation = useMutation({
    mutationFn: apiRejectUser,
    onMutate: (id) => setProcessingId(id),
    onSuccess: (_, id) => {
      toast("success", "User rejected");
      queryClient.invalidateQueries({ queryKey: ["pendingUsers"] });
      setProcessingId(null);
    },
    onError: () => {
      toast("error", "Failed to reject user");
      setProcessingId(null);
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader />
      </div>
    );
  }

  const users = pendingUsers ?? [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-text">Pending Approvals</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Review and approve new user registrations
        </p>
      </div>

      {users.length === 0 ? (
        <EmptyState
          icon={<UserCheck className="h-12 w-12" />}
          title="No pending approvals"
          description="All registration requests have been reviewed."
        />
      ) : (
        <div className="space-y-4">
          {users.map((user: User) => (
            <Card key={user.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                    {user.first_name?.[0]}{user.last_name?.[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-text">
                        {user.first_name} {user.last_name}
                      </h3>
                      <Badge variant="warning">
                        <Clock className="mr-1 h-3 w-3" />
                        Pending
                      </Badge>
                    </div>
                    <p className="text-xs text-text-secondary mt-0.5">
                      @{user.username} · {user.email}
                    </p>
                    <p className="text-xs text-text-secondary">
                      Role: <span className="font-medium capitalize">{user.role}</span>
                      {user.organization && (
                        <> · Org: <span className="font-medium">{user.organization.name}</span></>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => rejectMutation.mutate(user.id)}
                    disabled={processingId === user.id}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Reject
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => approveMutation.mutate(user.id)}
                    disabled={processingId === user.id}
                  >
                    <Check className="h-4 w-4 mr-1" />
                    Approve
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
