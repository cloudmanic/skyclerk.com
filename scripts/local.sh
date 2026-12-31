#!/bin/bash

# Date: 5/23/2020
# Author(s): Spicer Matthews (spicer@skyclerk.com)
# Copyright: 2020 Cloudmanic Labs, LLC. All rights reserved.
#
# Run a local testing server

pushd ../

# Run local server
#hugo server -D --bind 0.0.0.0 --baseURL http://stowe.local:1313
hugo server -D

# Back to root dir
popd
