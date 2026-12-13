// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "HanaUI",
    platforms: [
        .iOS(.v17),
        .macOS(.v14),
    ],
    products: [
        .library(name: "HanaUITokens", targets: ["HanaUITokens"]),
        .library(name: "HanaUIIcons", targets: ["HanaUIIcons"]),
        .library(name: "HanaUIBrandIcons", targets: ["HanaUIBrandIcons"]),
    ],
    targets: [
        .target(
            name: "HanaUITokens",
            path: "packages/ui-apple/Sources/HanaUITokens",
            resources: [
                .process("Resources"),
            ]
        ),
        .target(
            name: "HanaUIIcons",
            dependencies: ["HanaUITokens"],
            path: "packages/ui-apple/Sources/HanaUIIcons",
            resources: [
                .process("Resources"),
            ]
        ),
        .target(
            name: "HanaUIBrandIcons",
            dependencies: ["HanaUITokens", "HanaUIIcons"],
            path: "packages/ui-apple/Sources/HanaUIBrandIcons",
            resources: [
                .process("Resources"),
            ]
        ),
        .testTarget(
            name: "HanaUITokensTests",
            dependencies: ["HanaUITokens", "HanaUIIcons", "HanaUIBrandIcons"],
            path: "packages/ui-apple/Tests/HanaUITokensTests"
        ),
    ]
)
