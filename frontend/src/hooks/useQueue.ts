import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api/axios';
import { QueueEntry } from '../types';

export const useQueue = () => {
  const queryClient = useQueryClient();

  const queueQuery = useQuery({
    queryKey: ['queue'],
    queryFn: async (): Promise<QueueEntry[]> => {
      const { data } = await api.get('/queue/live');
      return data;
    },
    refetchInterval: 30000, // Refresh every 30s
  });

  const joinQueueMutation = useMutation({
    mutationFn: async (entry: Partial<QueueEntry>) => {
      const { data } = await api.post('/queue/join', entry);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['queue'] });
    },
  });

  return {
    queue: queueQuery.data || [],
    isLoading: queueQuery.isLoading,
    joinQueue: joinQueueMutation.mutate,
  };
};