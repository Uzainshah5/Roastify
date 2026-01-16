import React from 'react';
import Button from '../../../components/ui/Button';

const LoginButton = ({ onClick, loading }) => {
  return (
    <Button
      variant="default"
      size="lg"
      fullWidth
      loading={loading}
      iconName="Music"
      iconPosition="left"
      onClick={onClick}
      className="bg-[#1DB954] hover:bg-[#1ed760] text-white border-none shadow-lg hover:shadow-xl transition-all"
    >
      {loading ? 'Connecting to Spotify...' : 'Login with Spotify'}
    </Button>
  );
};

export default LoginButton;