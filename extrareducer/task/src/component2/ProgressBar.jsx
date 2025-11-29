/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react';

const ProgressBar = ({ completionPercentage }) => {
  return (
    <div className="progress-bar">
      <div className="filler" style={{ width: `${completionPercentage}%` }} />
    </div>
  );
};

export default ProgressBar;
