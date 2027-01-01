import org.gradle.api.publish.PublishingExtension

plugins {
    alias(libs.plugins.android.library) apply false
    alias(libs.plugins.kotlin.android) apply false
    alias(libs.plugins.kotlin.jvm) apply false
    alias(libs.plugins.kotlin.compose) apply false
}

subprojects {
    group = "com.dokdo2013.hana"
    version = (findProperty("hanaVersion") as String?)?.takeIf { it.isNotBlank() } ?: "0.7.11"

    pluginManager.withPlugin("maven-publish") {
        extensions.configure<PublishingExtension> {
            repositories {
                maven {
                    name = "GitHubPackages"
                    url = uri("https://maven.pkg.github.com/dokdo2013/hana-ui")
                    credentials {
                        username = System.getenv("GITHUB_ACTOR") ?: (findProperty("gpr.user") as String?) ?: ""
                        password = System.getenv("GITHUB_TOKEN") ?: (findProperty("gpr.key") as String?) ?: ""
                    }
                }
            }
        }
    }
}
