import { useState, useEffect } from 'react';
import { fetchWebApi } from './spotify';

export function useTopItems(token: string | null, type: 'tracks' | 'artists', timeRange: string) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    const endpoint = type === 'tracks' ? '/me/top/tracks' : '/me/top/artists';
    
    fetchWebApi(token, endpoint, timeRange)
      .then(res => {
        setData(res.items || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [token, type, timeRange]);

  return { data, loading };
}

export function useAudioFeatures(token: string | null, trackIds: string[]) {
  const [features, setFeatures] = useState<any[]>([]);
  
  useEffect(() => {
    if (!token || trackIds.length === 0) return;
    
    fetchWebApi(token, `/audio-features?ids=${trackIds.join(',')}`)
      .then(res => setFeatures(res.audio_features || []))
      .catch(() => {});
  }, [token, trackIds]);

  return features;
}
