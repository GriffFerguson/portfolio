FROM mongo

COPY ./mongod.conf /etc/mongod.conf
COPY ./mongo_docker_entrypoint.js /docker-entrypoint-initdb.d/mongo-init.js

ARG MONGO_INITDB_ROOT_USERNAME
ARG MONGO_INITDB_ROOT_PASSWORD
ARG MONGO_INITDB_ROOT_DATABASE
ARG MONGO_USER
ARG MONGO_PASSWORD

WORKDIR /docker-entrypoint-initdb.d
RUN cat /run/secrets >> .env && \
    cat /run/secrets >> .env && \
    cat /run/secrets >> .env && \
    cat /run/secrets >> .env && \
    cat /run/secrets >> .env

RUN echo ".env contents:" && cat .env

ENTRYPOINT [ "bash", "/usr/local/bin/docker-entrypoint.sh" ]
EXPOSE 27017
CMD ["mongod"]