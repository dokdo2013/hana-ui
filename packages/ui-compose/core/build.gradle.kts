plugins {
    alias(libs.plugins.android.library)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
    `maven-publish`
}

android {
    namespace = "com.dokdo2013.hana.ui.core"
    compileSdk = 36

    defaultConfig {
        minSdk = 26
    }

    buildFeatures {
        compose = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    publishing {
        singleVariant("release") {
            withSourcesJar()
        }
    }
}

dependencies {
    api(project(":tokens"))
    api(project(":icons"))
    api(platform(libs.androidx.compose.bom))
    api(libs.androidx.compose.ui)
    api(libs.androidx.compose.foundation)
    api(libs.androidx.compose.animation)
    // Material3 is used STRICTLY for native platform structural primitives
    // (ModalBottomSheet, SheetState, WindowInsets composition). No MaterialTheme
    // colors, typography, or Material components leak into Hana surfaces.
    implementation(libs.androidx.compose.material3)
    implementation(libs.androidx.activity.compose)
    lintPublish(project(":lint")) {
        isTransitive = false
    }
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.annotation)
    testImplementation(libs.junit)
}

afterEvaluate {
    publishing {
        publications {
            create<MavenPublication>("release") {
                from(components["release"])
                artifactId = "hana-ui-core"
            }
        }
    }
}
