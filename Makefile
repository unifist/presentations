ACCOUNT=unifist
IMAGE=presentations
INSTALL=node:22.23.3-alpine3.24
VERSION?=$(shell cat VERSION)
DECK?=sample
PORT?=3030
TTY=$(shell if tty -s; then echo "-it"; fi)
VOLUMES=-v ${PWD}/template:/opt/service/template \
		-v ${PWD}/decks:/opt/service/decks \
		-v ${PWD}/test:/opt/service/test \
		-v ${PWD}/package.json:/opt/service/package.json \
		-v ${PWD}/package-lock.json:/opt/service/package-lock.json \
		-v ${PWD}/tsconfig.json:/opt/service/tsconfig.json \
		-v ${PWD}/eslint.config.js:/opt/service/eslint.config.js \
		-v ${PWD}/vitest.config.ts:/opt/service/vitest.config.ts \
		-v ${PWD}/Jenkinsfile:/opt/service/Jenkinsfile:ro \
		-v ${PWD}/Makefile:/opt/service/Makefile:ro \
		-v ${PWD}/VERSION:/opt/service/VERSION:ro \
		-v ${PWD}/CHANGELOG.md:/opt/service/CHANGELOG.md:ro
DIST=-v ${PWD}/dist:/opt/service/dist
# Setup reads the sources and keeps nothing, so it gets only what it uses, read-only
PACKAGE=-v ${PWD}/template:/opt/service/template:ro \
	-v ${PWD}/decks:/opt/service/decks:ro \
	-v ${PWD}/package.json:/opt/service/package.json:ro \
	-v ${PWD}/package-lock.json:/opt/service/package-lock.json:ro

.PHONY: build shell test lint setup dist serve stop clean tag untag help
.DEFAULT_GOAL := help

build: ## Builds the docker image
	docker build . -t $(ACCOUNT)/$(IMAGE):$(VERSION)

shell: ## Opens a shell in the container
	docker run --rm $(TTY) $(VOLUMES) $(ACCOUNT)/$(IMAGE):$(VERSION) sh

test: ## Runs the tests with coverage
	docker run --rm $(TTY) $(VOLUMES) $(ACCOUNT)/$(IMAGE):$(VERSION) npm run test

lint: ## Runs the typecheck and eslint
	docker run --rm $(TTY) $(VOLUMES) $(ACCOUNT)/$(IMAGE):$(VERSION) npm run lint

setup: ## Checks every deck builds from a clean install
	docker run --rm $(TTY) $(PACKAGE) $(INSTALL) sh -c "mkdir -p /opt/install && cp -r /opt/service/. /opt/install && \
	cd /opt/install && npm ci && npm run dist"

dist: ## Builds every deck into dist/
	mkdir -p dist
	docker run --rm $(TTY) $(VOLUMES) $(DIST) $(ACCOUNT)/$(IMAGE):$(VERSION) npm run dist

serve: ## Serves a deck on PORT (DECK=sample, PORT=3030)
	-@docker rm -f $(IMAGE) >/dev/null 2>&1
	docker run --rm --init --name $(IMAGE) $(TTY) $(VOLUMES) -p 127.0.0.1:$(PORT):3030 $(ACCOUNT)/$(IMAGE):$(VERSION) npm run serve -- $(DECK)

stop: ## Stops the served deck
	-docker rm -f $(IMAGE)

clean: ## Removes dist
	rm -rf dist

tag: ## Tags the version and pushes the tag
	git rev-parse -q --verify refs/tags/$(VERSION) || git tag -a $(VERSION) -m "Version $(VERSION)"
	git push origin --tags

untag: ## Removes the version's tag
	-git tag -d $(VERSION)
	git push origin ":refs/tags/$(VERSION)"

help: ## Lists the targets
	@awk -F ':.*## ' '/^[a-z-]+:.*## /{printf "%-16s %s\n", $$1, $$2}' $(MAKEFILE_LIST)
