#!/bin/bash

# Date: 5/23/2020
# Author(s): Spicer Matthews (spicer@skyclerk.com)
# Copyright: 2020 Cloudmanic Labs, LLC. All rights reserved.
#
# Build the site into docs/ and push it. GitHub Pages serves docs/ from master.

pushd ../

# Build HTML. Old files with stale fingerprints in their names are removed.
#hugo --minify // TODO(spicer): this messes up the SVG for twitter logo
hugo --cleanDestinationDir

# Commit to Git
git add -A .
git commit -m "New deploy of site from deploy.sh"
git push origin master

# Back to root dir
popd
