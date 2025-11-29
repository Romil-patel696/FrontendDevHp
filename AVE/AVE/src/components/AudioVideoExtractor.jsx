import React, { useState } from 'react';
import FileUpload from './FileUpload';
import { createFFmpeg, fetchFile } from '@ffmpeg/ffmpeg';

const ffmpeg = createFFmpeg({ log: true });

const AudioVideoExtractor = () => {
  const [video, setVideo] = useState(null);
  const [audio, setAudio] = useState(null);
  const [loading, setLoading] = useState(false);

  const extractAudio = async (file) => {
    setLoading(true);
    await ffmpeg.load();
    ffmpeg.FS('writeFile', 'input.mp4', await fetchFile(file));

    await ffmpeg.run('-i', 'input.mp4', 'output.mp3');

    const data = ffmpeg.FS('readFile', 'output.mp3');
    const audioUrl = URL.createObjectURL(new Blob([data.buffer], { type: 'audio/mp3' }));
    setAudio(audioUrl);
    setLoading(false);
  };

  const onFileUpload = (files) => {
    setVideo(URL.createObjectURL(files[0]));
    extractAudio(files[0]);
  };

  return (
    <div>
      <FileUpload onFileUpload={onFileUpload} />
      {video && <video controls src={video} width="600"></video>}
      {loading && <p>Extracting audio...</p>}
      {audio && <audio controls src={audio}></audio>}
    </div>
  );
};

export default AudioVideoExtractor;
