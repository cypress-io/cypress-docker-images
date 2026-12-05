#! /bin/bash

# Debian's ffmpeg package includes the libx264 encoder, which Cypress uses to record videos.
# The version is the one Debian ships for the BASE_IMAGE release.

apt-get update \
  && apt-get install --no-install-recommends -y ffmpeg

if [[ $? -ne 0 ]]; then
    echo "failed to install ffmpeg"
    exit 1;
fi

if ! ffmpeg -hide_banner -encoders | grep -q ' libx264 '; then
    echo "the installed ffmpeg does not include the libx264 encoder"
    exit 1;
fi

ffmpeg -hide_banner -version | head -n 1

# The global cleanup also removes the package lists, but only in a later layer, which leaves them in this one
rm -rf /var/lib/apt/lists/*
