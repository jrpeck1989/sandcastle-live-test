# The published image's home folder belongs to user 1000. GitHub-hosted runners
# start containers as their own user, so hand the home folder to that user.
FROM ghcr.io/jrpeck1989/sandcastle-runner-node24@sha256:d5801fe9c01acc505b507b86fdc4ebd6e0a5e1c9900ea1977497893b4ca01d6a
ARG AGENT_UID=1001
ARG AGENT_GID=1001
USER 0
RUN groupmod -o -g "${AGENT_GID}" node && usermod -o -u "${AGENT_UID}" -g "${AGENT_GID}" agent && chown -R "${AGENT_UID}:${AGENT_GID}" /home/agent
USER ${AGENT_UID}:${AGENT_GID}
