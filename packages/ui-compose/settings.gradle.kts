pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "hana-ui-compose"
include(":tokens")
include(":icons")
include(":brand-icons")
include(":core")
include(":chat")
include(":media")
include(":charts")
include(":lint")
