# Use Ruby 3.3
FROM ruby:3.3.6-slim

# Install dependencies
RUN apt-get update -qq && \
    apt-get install -y --no-install-recommends \
    build-essential \
    postgresql-client \
    libpq-dev \
    git \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy Gemfile and Gemfile.lock
COPY Gemfile Gemfile.lock ./

# Install gems
RUN bundle install

# Copy the rest of the application
COPY . .

# Create tmp and log directories
RUN mkdir -p tmp/pids log

# Expose port 3000
EXPOSE 3000

# Start the server
CMD ["./bin/docker-entrypoint.sh"]
