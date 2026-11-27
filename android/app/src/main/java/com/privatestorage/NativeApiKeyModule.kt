package com.privatestorage

import com.facebook.react.bridge.ReactApplicationContext


class NativeApiKeyModule(reactContext: ReactApplicationContext) : NativeApiKeySpec(reactContext) {
    override fun getName(): String {
        return NAME
    }

    override fun getApiKey(): String {
        return BuildConfig.MY_API_KEY
    }

    companion object {
        const val NAME = "NativeApiKey"
    }
}