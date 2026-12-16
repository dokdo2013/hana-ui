// Hana UI icons. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다.
@file:Suppress("unused")

package com.dokdo2013.hana.ui.icons

import androidx.annotation.DrawableRes

enum class HIconWeight { Regular, Bold, Fill }

enum class HIconName(
    val rawValue: String,
    @DrawableRes val regularRes: Int,
    @DrawableRes val boldRes: Int,
    @DrawableRes val fillRes: Int,
) {
    ArrowLeft("arrow-left", R.drawable.hana_ic_arrow_left, R.drawable.hana_ic_arrow_left_bold, R.drawable.hana_ic_arrow_left_fill),
    ArrowRight("arrow-right", R.drawable.hana_ic_arrow_right, R.drawable.hana_ic_arrow_right_bold, R.drawable.hana_ic_arrow_right_fill),
    ArrowUp("arrow-up", R.drawable.hana_ic_arrow_up, R.drawable.hana_ic_arrow_up_bold, R.drawable.hana_ic_arrow_up_fill),
    ArrowDown("arrow-down", R.drawable.hana_ic_arrow_down, R.drawable.hana_ic_arrow_down_bold, R.drawable.hana_ic_arrow_down_fill),
    ArrowUpLeft("arrow-up-left", R.drawable.hana_ic_arrow_up_left, R.drawable.hana_ic_arrow_up_left_bold, R.drawable.hana_ic_arrow_up_left_fill),
    ArrowUpRight("arrow-up-right", R.drawable.hana_ic_arrow_up_right, R.drawable.hana_ic_arrow_up_right_bold, R.drawable.hana_ic_arrow_up_right_fill),
    ChevronLeft("chevron-left", R.drawable.hana_ic_chevron_left, R.drawable.hana_ic_chevron_left_bold, R.drawable.hana_ic_chevron_left_fill),
    ChevronRight("chevron-right", R.drawable.hana_ic_chevron_right, R.drawable.hana_ic_chevron_right_bold, R.drawable.hana_ic_chevron_right_fill),
    ChevronUp("chevron-up", R.drawable.hana_ic_chevron_up, R.drawable.hana_ic_chevron_up_bold, R.drawable.hana_ic_chevron_up_fill),
    ChevronDown("chevron-down", R.drawable.hana_ic_chevron_down, R.drawable.hana_ic_chevron_down_bold, R.drawable.hana_ic_chevron_down_fill),
    ChevronUpDown("chevron-up-down", R.drawable.hana_ic_chevron_up_down, R.drawable.hana_ic_chevron_up_down_bold, R.drawable.hana_ic_chevron_up_down_fill),
    ExternalLink("external-link", R.drawable.hana_ic_external_link, R.drawable.hana_ic_external_link_bold, R.drawable.hana_ic_external_link_fill),
    Expand("expand", R.drawable.hana_ic_expand, R.drawable.hana_ic_expand_bold, R.drawable.hana_ic_expand_fill),
    Collapse("collapse", R.drawable.hana_ic_collapse, R.drawable.hana_ic_collapse_bold, R.drawable.hana_ic_collapse_fill),
    Reply("reply", R.drawable.hana_ic_reply, R.drawable.hana_ic_reply_bold, R.drawable.hana_ic_reply_fill),
    Forward("forward", R.drawable.hana_ic_forward, R.drawable.hana_ic_forward_bold, R.drawable.hana_ic_forward_fill),
    Undo("undo", R.drawable.hana_ic_undo, R.drawable.hana_ic_undo_bold, R.drawable.hana_ic_undo_fill),
    Redo("redo", R.drawable.hana_ic_redo, R.drawable.hana_ic_redo_bold, R.drawable.hana_ic_redo_fill),
    Refresh("refresh", R.drawable.hana_ic_refresh, R.drawable.hana_ic_refresh_bold, R.drawable.hana_ic_refresh_fill),
    Reset("reset", R.drawable.hana_ic_reset, R.drawable.hana_ic_reset_bold, R.drawable.hana_ic_reset_fill),
    Repeat("repeat", R.drawable.hana_ic_repeat, R.drawable.hana_ic_repeat_bold, R.drawable.hana_ic_repeat_fill),
    Branch("branch", R.drawable.hana_ic_branch, R.drawable.hana_ic_branch_bold, R.drawable.hana_ic_branch_fill),
    DragHandle("drag-handle", R.drawable.hana_ic_drag_handle, R.drawable.hana_ic_drag_handle_bold, R.drawable.hana_ic_drag_handle_fill),
    Add("add", R.drawable.hana_ic_add, R.drawable.hana_ic_add_bold, R.drawable.hana_ic_add_fill),
    Remove("remove", R.drawable.hana_ic_remove, R.drawable.hana_ic_remove_bold, R.drawable.hana_ic_remove_fill),
    Close("close", R.drawable.hana_ic_close, R.drawable.hana_ic_close_bold, R.drawable.hana_ic_close_fill),
    Check("check", R.drawable.hana_ic_check, R.drawable.hana_ic_check_bold, R.drawable.hana_ic_check_fill),
    CheckDouble("check-double", R.drawable.hana_ic_check_double, R.drawable.hana_ic_check_double_bold, R.drawable.hana_ic_check_double_fill),
    Search("search", R.drawable.hana_ic_search, R.drawable.hana_ic_search_bold, R.drawable.hana_ic_search_fill),
    Edit("edit", R.drawable.hana_ic_edit, R.drawable.hana_ic_edit_bold, R.drawable.hana_ic_edit_fill),
    Compose("compose", R.drawable.hana_ic_compose, R.drawable.hana_ic_compose_bold, R.drawable.hana_ic_compose_fill),
    Delete("delete", R.drawable.hana_ic_delete, R.drawable.hana_ic_delete_bold, R.drawable.hana_ic_delete_fill),
    DeleteSweep("delete-sweep", R.drawable.hana_ic_delete_sweep, R.drawable.hana_ic_delete_sweep_bold, R.drawable.hana_ic_delete_sweep_fill),
    Copy("copy", R.drawable.hana_ic_copy, R.drawable.hana_ic_copy_bold, R.drawable.hana_ic_copy_fill),
    Cut("cut", R.drawable.hana_ic_cut, R.drawable.hana_ic_cut_bold, R.drawable.hana_ic_cut_fill),
    Paste("paste", R.drawable.hana_ic_paste, R.drawable.hana_ic_paste_bold, R.drawable.hana_ic_paste_fill),
    ClipboardCheck("clipboard-check", R.drawable.hana_ic_clipboard_check, R.drawable.hana_ic_clipboard_check_bold, R.drawable.hana_ic_clipboard_check_fill),
    Save("save", R.drawable.hana_ic_save, R.drawable.hana_ic_save_bold, R.drawable.hana_ic_save_fill),
    Download("download", R.drawable.hana_ic_download, R.drawable.hana_ic_download_bold, R.drawable.hana_ic_download_fill),
    Upload("upload", R.drawable.hana_ic_upload, R.drawable.hana_ic_upload_bold, R.drawable.hana_ic_upload_fill),
    Share("share", R.drawable.hana_ic_share, R.drawable.hana_ic_share_bold, R.drawable.hana_ic_share_fill),
    Send("send", R.drawable.hana_ic_send, R.drawable.hana_ic_send_bold, R.drawable.hana_ic_send_fill),
    Attach("attach", R.drawable.hana_ic_attach, R.drawable.hana_ic_attach_bold, R.drawable.hana_ic_attach_fill),
    Link("link", R.drawable.hana_ic_link, R.drawable.hana_ic_link_bold, R.drawable.hana_ic_link_fill),
    MoreHorizontal("more-horizontal", R.drawable.hana_ic_more_horizontal, R.drawable.hana_ic_more_horizontal_bold, R.drawable.hana_ic_more_horizontal_fill),
    MoreVertical("more-vertical", R.drawable.hana_ic_more_vertical, R.drawable.hana_ic_more_vertical_bold, R.drawable.hana_ic_more_vertical_fill),
    Menu("menu", R.drawable.hana_ic_menu, R.drawable.hana_ic_menu_bold, R.drawable.hana_ic_menu_fill),
    MenuOpen("menu-open", R.drawable.hana_ic_menu_open, R.drawable.hana_ic_menu_open_bold, R.drawable.hana_ic_menu_open_fill),
    Filter("filter", R.drawable.hana_ic_filter, R.drawable.hana_ic_filter_bold, R.drawable.hana_ic_filter_fill),
    Sliders("sliders", R.drawable.hana_ic_sliders, R.drawable.hana_ic_sliders_bold, R.drawable.hana_ic_sliders_fill),
    SlidersHorizontal("sliders-horizontal", R.drawable.hana_ic_sliders_horizontal, R.drawable.hana_ic_sliders_horizontal_bold, R.drawable.hana_ic_sliders_horizontal_fill),
    LogIn("log-in", R.drawable.hana_ic_log_in, R.drawable.hana_ic_log_in_bold, R.drawable.hana_ic_log_in_fill),
    LogOut("log-out", R.drawable.hana_ic_log_out, R.drawable.hana_ic_log_out_bold, R.drawable.hana_ic_log_out_fill),
    Archive("archive", R.drawable.hana_ic_archive, R.drawable.hana_ic_archive_bold, R.drawable.hana_ic_archive_fill),
    Play("play", R.drawable.hana_ic_play, R.drawable.hana_ic_play_bold, R.drawable.hana_ic_play_fill),
    Pause("pause", R.drawable.hana_ic_pause, R.drawable.hana_ic_pause_bold, R.drawable.hana_ic_pause_fill),
    Stop("stop", R.drawable.hana_ic_stop, R.drawable.hana_ic_stop_bold, R.drawable.hana_ic_stop_fill),
    PlayCircle("play-circle", R.drawable.hana_ic_play_circle, R.drawable.hana_ic_play_circle_bold, R.drawable.hana_ic_play_circle_fill),
    StopCircle("stop-circle", R.drawable.hana_ic_stop_circle, R.drawable.hana_ic_stop_circle_bold, R.drawable.hana_ic_stop_circle_fill),
    FastForward("fast-forward", R.drawable.hana_ic_fast_forward, R.drawable.hana_ic_fast_forward_bold, R.drawable.hana_ic_fast_forward_fill),
    Rewind("rewind", R.drawable.hana_ic_rewind, R.drawable.hana_ic_rewind_bold, R.drawable.hana_ic_rewind_fill),
    Star("star", R.drawable.hana_ic_star, R.drawable.hana_ic_star_bold, R.drawable.hana_ic_star_fill),
    Bookmark("bookmark", R.drawable.hana_ic_bookmark, R.drawable.hana_ic_bookmark_bold, R.drawable.hana_ic_bookmark_fill),
    Pin("pin", R.drawable.hana_ic_pin, R.drawable.hana_ic_pin_bold, R.drawable.hana_ic_pin_fill),
    Heart("heart", R.drawable.hana_ic_heart, R.drawable.hana_ic_heart_bold, R.drawable.hana_ic_heart_fill),
    Eye("eye", R.drawable.hana_ic_eye, R.drawable.hana_ic_eye_bold, R.drawable.hana_ic_eye_fill),
    EyeOff("eye-off", R.drawable.hana_ic_eye_off, R.drawable.hana_ic_eye_off_bold, R.drawable.hana_ic_eye_off_fill),
    Lock("lock", R.drawable.hana_ic_lock, R.drawable.hana_ic_lock_bold, R.drawable.hana_ic_lock_fill),
    Unlock("unlock", R.drawable.hana_ic_unlock, R.drawable.hana_ic_unlock_bold, R.drawable.hana_ic_unlock_fill),
    Key("key", R.drawable.hana_ic_key, R.drawable.hana_ic_key_bold, R.drawable.hana_ic_key_fill),
    Power("power", R.drawable.hana_ic_power, R.drawable.hana_ic_power_bold, R.drawable.hana_ic_power_fill),
    Info("info", R.drawable.hana_ic_info, R.drawable.hana_ic_info_bold, R.drawable.hana_ic_info_fill),
    Help("help", R.drawable.hana_ic_help, R.drawable.hana_ic_help_bold, R.drawable.hana_ic_help_fill),
    Warning("warning", R.drawable.hana_ic_warning, R.drawable.hana_ic_warning_bold, R.drawable.hana_ic_warning_fill),
    WarningCircle("warning-circle", R.drawable.hana_ic_warning_circle, R.drawable.hana_ic_warning_circle_bold, R.drawable.hana_ic_warning_circle_fill),
    WarningOctagon("warning-octagon", R.drawable.hana_ic_warning_octagon, R.drawable.hana_ic_warning_octagon_bold, R.drawable.hana_ic_warning_octagon_fill),
    CheckCircle("check-circle", R.drawable.hana_ic_check_circle, R.drawable.hana_ic_check_circle_bold, R.drawable.hana_ic_check_circle_fill),
    XCircle("x-circle", R.drawable.hana_ic_x_circle, R.drawable.hana_ic_x_circle_bold, R.drawable.hana_ic_x_circle_fill),
    MinusCircle("minus-circle", R.drawable.hana_ic_minus_circle, R.drawable.hana_ic_minus_circle_bold, R.drawable.hana_ic_minus_circle_fill),
    PlusCircle("plus-circle", R.drawable.hana_ic_plus_circle, R.drawable.hana_ic_plus_circle_bold, R.drawable.hana_ic_plus_circle_fill),
    Circle("circle", R.drawable.hana_ic_circle, R.drawable.hana_ic_circle_bold, R.drawable.hana_ic_circle_fill),
    Prohibit("prohibit", R.drawable.hana_ic_prohibit, R.drawable.hana_ic_prohibit_bold, R.drawable.hana_ic_prohibit_fill),
    Spinner("spinner", R.drawable.hana_ic_spinner, R.drawable.hana_ic_spinner_bold, R.drawable.hana_ic_spinner_fill),
    ShieldCheck("shield-check", R.drawable.hana_ic_shield_check, R.drawable.hana_ic_shield_check_bold, R.drawable.hana_ic_shield_check_fill),
    ShieldWarning("shield-warning", R.drawable.hana_ic_shield_warning, R.drawable.hana_ic_shield_warning_bold, R.drawable.hana_ic_shield_warning_fill),
    Home("home", R.drawable.hana_ic_home, R.drawable.hana_ic_home_bold, R.drawable.hana_ic_home_fill),
    Settings("settings", R.drawable.hana_ic_settings, R.drawable.hana_ic_settings_bold, R.drawable.hana_ic_settings_fill),
    Bell("bell", R.drawable.hana_ic_bell, R.drawable.hana_ic_bell_bold, R.drawable.hana_ic_bell_fill),
    BellOff("bell-off", R.drawable.hana_ic_bell_off, R.drawable.hana_ic_bell_off_bold, R.drawable.hana_ic_bell_off_fill),
    Calendar("calendar", R.drawable.hana_ic_calendar, R.drawable.hana_ic_calendar_bold, R.drawable.hana_ic_calendar_fill),
    CalendarCheck("calendar-check", R.drawable.hana_ic_calendar_check, R.drawable.hana_ic_calendar_check_bold, R.drawable.hana_ic_calendar_check_fill),
    CalendarPlus("calendar-plus", R.drawable.hana_ic_calendar_plus, R.drawable.hana_ic_calendar_plus_bold, R.drawable.hana_ic_calendar_plus_fill),
    CalendarX("calendar-x", R.drawable.hana_ic_calendar_x, R.drawable.hana_ic_calendar_x_bold, R.drawable.hana_ic_calendar_x_fill),
    Clock("clock", R.drawable.hana_ic_clock, R.drawable.hana_ic_clock_bold, R.drawable.hana_ic_clock_fill),
    Timer("timer", R.drawable.hana_ic_timer, R.drawable.hana_ic_timer_bold, R.drawable.hana_ic_timer_fill),
    History("history", R.drawable.hana_ic_history, R.drawable.hana_ic_history_bold, R.drawable.hana_ic_history_fill),
    User("user", R.drawable.hana_ic_user, R.drawable.hana_ic_user_bold, R.drawable.hana_ic_user_fill),
    UserCircle("user-circle", R.drawable.hana_ic_user_circle, R.drawable.hana_ic_user_circle_bold, R.drawable.hana_ic_user_circle_fill),
    Users("users", R.drawable.hana_ic_users, R.drawable.hana_ic_users_bold, R.drawable.hana_ic_users_fill),
    Chat("chat", R.drawable.hana_ic_chat, R.drawable.hana_ic_chat_bold, R.drawable.hana_ic_chat_fill),
    ChatSquare("chat-square", R.drawable.hana_ic_chat_square, R.drawable.hana_ic_chat_square_bold, R.drawable.hana_ic_chat_square_fill),
    ChatDashed("chat-dashed", R.drawable.hana_ic_chat_dashed, R.drawable.hana_ic_chat_dashed_bold, R.drawable.hana_ic_chat_dashed_fill),
    Chats("chats", R.drawable.hana_ic_chats, R.drawable.hana_ic_chats_bold, R.drawable.hana_ic_chats_fill),
    ChatText("chat-text", R.drawable.hana_ic_chat_text, R.drawable.hana_ic_chat_text_bold, R.drawable.hana_ic_chat_text_fill),
    File("file", R.drawable.hana_ic_file, R.drawable.hana_ic_file_bold, R.drawable.hana_ic_file_fill),
    FileText("file-text", R.drawable.hana_ic_file_text, R.drawable.hana_ic_file_text_bold, R.drawable.hana_ic_file_text_fill),
    Folder("folder", R.drawable.hana_ic_folder, R.drawable.hana_ic_folder_bold, R.drawable.hana_ic_folder_fill),
    Image("image", R.drawable.hana_ic_image, R.drawable.hana_ic_image_bold, R.drawable.hana_ic_image_fill),
    Images("images", R.drawable.hana_ic_images, R.drawable.hana_ic_images_bold, R.drawable.hana_ic_images_fill),
    Camera("camera", R.drawable.hana_ic_camera, R.drawable.hana_ic_camera_bold, R.drawable.hana_ic_camera_fill),
    Video("video", R.drawable.hana_ic_video, R.drawable.hana_ic_video_bold, R.drawable.hana_ic_video_fill),
    Film("film", R.drawable.hana_ic_film, R.drawable.hana_ic_film_bold, R.drawable.hana_ic_film_fill),
    FilmSlate("film-slate", R.drawable.hana_ic_film_slate, R.drawable.hana_ic_film_slate_bold, R.drawable.hana_ic_film_slate_fill),
    MonitorPlay("monitor-play", R.drawable.hana_ic_monitor_play, R.drawable.hana_ic_monitor_play_bold, R.drawable.hana_ic_monitor_play_fill),
    Tv("tv", R.drawable.hana_ic_tv, R.drawable.hana_ic_tv_bold, R.drawable.hana_ic_tv_fill),
    Monitor("monitor", R.drawable.hana_ic_monitor, R.drawable.hana_ic_monitor_bold, R.drawable.hana_ic_monitor_fill),
    Desktop("desktop", R.drawable.hana_ic_desktop, R.drawable.hana_ic_desktop_bold, R.drawable.hana_ic_desktop_fill),
    Phone("phone", R.drawable.hana_ic_phone, R.drawable.hana_ic_phone_bold, R.drawable.hana_ic_phone_fill),
    PhoneOff("phone-off", R.drawable.hana_ic_phone_off, R.drawable.hana_ic_phone_off_bold, R.drawable.hana_ic_phone_off_fill),
    Microphone("microphone", R.drawable.hana_ic_microphone, R.drawable.hana_ic_microphone_bold, R.drawable.hana_ic_microphone_fill),
    MicrophoneOff("microphone-off", R.drawable.hana_ic_microphone_off, R.drawable.hana_ic_microphone_off_bold, R.drawable.hana_ic_microphone_off_fill),
    Volume("volume", R.drawable.hana_ic_volume, R.drawable.hana_ic_volume_bold, R.drawable.hana_ic_volume_fill),
    VolumeOff("volume-off", R.drawable.hana_ic_volume_off, R.drawable.hana_ic_volume_off_bold, R.drawable.hana_ic_volume_off_fill),
    Waveform("waveform", R.drawable.hana_ic_waveform, R.drawable.hana_ic_waveform_bold, R.drawable.hana_ic_waveform_fill),
    Broadcast("broadcast", R.drawable.hana_ic_broadcast, R.drawable.hana_ic_broadcast_bold, R.drawable.hana_ic_broadcast_fill),
    Rss("rss", R.drawable.hana_ic_rss, R.drawable.hana_ic_rss_bold, R.drawable.hana_ic_rss_fill),
    Megaphone("megaphone", R.drawable.hana_ic_megaphone, R.drawable.hana_ic_megaphone_bold, R.drawable.hana_ic_megaphone_fill),
    Inbox("inbox", R.drawable.hana_ic_inbox, R.drawable.hana_ic_inbox_bold, R.drawable.hana_ic_inbox_fill),
    Mail("mail", R.drawable.hana_ic_mail, R.drawable.hana_ic_mail_bold, R.drawable.hana_ic_mail_fill),
    MailOpen("mail-open", R.drawable.hana_ic_mail_open, R.drawable.hana_ic_mail_open_bold, R.drawable.hana_ic_mail_open_fill),
    BookOpen("book-open", R.drawable.hana_ic_book_open, R.drawable.hana_ic_book_open_bold, R.drawable.hana_ic_book_open_fill),
    Lightbulb("lightbulb", R.drawable.hana_ic_lightbulb, R.drawable.hana_ic_lightbulb_bold, R.drawable.hana_ic_lightbulb_fill),
    Lightning("lightning", R.drawable.hana_ic_lightning, R.drawable.hana_ic_lightning_bold, R.drawable.hana_ic_lightning_fill),
    Flame("flame", R.drawable.hana_ic_flame, R.drawable.hana_ic_flame_bold, R.drawable.hana_ic_flame_fill),
    Snowflake("snowflake", R.drawable.hana_ic_snowflake, R.drawable.hana_ic_snowflake_bold, R.drawable.hana_ic_snowflake_fill),
    Wind("wind", R.drawable.hana_ic_wind, R.drawable.hana_ic_wind_bold, R.drawable.hana_ic_wind_fill),
    Drop("drop", R.drawable.hana_ic_drop, R.drawable.hana_ic_drop_bold, R.drawable.hana_ic_drop_fill),
    Thermometer("thermometer", R.drawable.hana_ic_thermometer, R.drawable.hana_ic_thermometer_bold, R.drawable.hana_ic_thermometer_fill),
    Sun("sun", R.drawable.hana_ic_sun, R.drawable.hana_ic_sun_bold, R.drawable.hana_ic_sun_fill),
    Moon("moon", R.drawable.hana_ic_moon, R.drawable.hana_ic_moon_bold, R.drawable.hana_ic_moon_fill),
    Sparkle("sparkle", R.drawable.hana_ic_sparkle, R.drawable.hana_ic_sparkle_bold, R.drawable.hana_ic_sparkle_fill),
    Robot("robot", R.drawable.hana_ic_robot, R.drawable.hana_ic_robot_bold, R.drawable.hana_ic_robot_fill),
    Cpu("cpu", R.drawable.hana_ic_cpu, R.drawable.hana_ic_cpu_bold, R.drawable.hana_ic_cpu_fill),
    Database("database", R.drawable.hana_ic_database, R.drawable.hana_ic_database_bold, R.drawable.hana_ic_database_fill),
    HardDrive("hard-drive", R.drawable.hana_ic_hard_drive, R.drawable.hana_ic_hard_drive_bold, R.drawable.hana_ic_hard_drive_fill),
    HardDrives("hard-drives", R.drawable.hana_ic_hard_drives, R.drawable.hana_ic_hard_drives_bold, R.drawable.hana_ic_hard_drives_fill),
    Router("router", R.drawable.hana_ic_router, R.drawable.hana_ic_router_bold, R.drawable.hana_ic_router_fill),
    Plug("plug", R.drawable.hana_ic_plug, R.drawable.hana_ic_plug_bold, R.drawable.hana_ic_plug_fill),
    Battery("battery", R.drawable.hana_ic_battery, R.drawable.hana_ic_battery_bold, R.drawable.hana_ic_battery_fill),
    Wifi("wifi", R.drawable.hana_ic_wifi, R.drawable.hana_ic_wifi_bold, R.drawable.hana_ic_wifi_fill),
    WifiOff("wifi-off", R.drawable.hana_ic_wifi_off, R.drawable.hana_ic_wifi_off_bold, R.drawable.hana_ic_wifi_off_fill),
    CloudDownload("cloud-download", R.drawable.hana_ic_cloud_download, R.drawable.hana_ic_cloud_download_bold, R.drawable.hana_ic_cloud_download_fill),
    CloudOff("cloud-off", R.drawable.hana_ic_cloud_off, R.drawable.hana_ic_cloud_off_bold, R.drawable.hana_ic_cloud_off_fill),
    Globe("globe", R.drawable.hana_ic_globe, R.drawable.hana_ic_globe_bold, R.drawable.hana_ic_globe_fill),
    Compass("compass", R.drawable.hana_ic_compass, R.drawable.hana_ic_compass_bold, R.drawable.hana_ic_compass_fill),
    Crosshair("crosshair", R.drawable.hana_ic_crosshair, R.drawable.hana_ic_crosshair_bold, R.drawable.hana_ic_crosshair_fill),
    MapPin("map-pin", R.drawable.hana_ic_map_pin, R.drawable.hana_ic_map_pin_bold, R.drawable.hana_ic_map_pin_fill),
    Radar("radar", R.drawable.hana_ic_radar, R.drawable.hana_ic_radar_bold, R.drawable.hana_ic_radar_fill),
    Activity("activity", R.drawable.hana_ic_activity, R.drawable.hana_ic_activity_bold, R.drawable.hana_ic_activity_fill),
    Heartbeat("heartbeat", R.drawable.hana_ic_heartbeat, R.drawable.hana_ic_heartbeat_bold, R.drawable.hana_ic_heartbeat_fill),
    ChartPie("chart-pie", R.drawable.hana_ic_chart_pie, R.drawable.hana_ic_chart_pie_bold, R.drawable.hana_ic_chart_pie_fill),
    ChartBar("chart-bar", R.drawable.hana_ic_chart_bar, R.drawable.hana_ic_chart_bar_bold, R.drawable.hana_ic_chart_bar_fill),
    ChartLine("chart-line", R.drawable.hana_ic_chart_line, R.drawable.hana_ic_chart_line_bold, R.drawable.hana_ic_chart_line_fill),
    Grid("grid", R.drawable.hana_ic_grid, R.drawable.hana_ic_grid_bold, R.drawable.hana_ic_grid_fill),
    GridNine("grid-nine", R.drawable.hana_ic_grid_nine, R.drawable.hana_ic_grid_nine_bold, R.drawable.hana_ic_grid_nine_fill),
    ListChecks("list-checks", R.drawable.hana_ic_list_checks, R.drawable.hana_ic_list_checks_bold, R.drawable.hana_ic_list_checks_fill),
    ListBullets("list-bullets", R.drawable.hana_ic_list_bullets, R.drawable.hana_ic_list_bullets_bold, R.drawable.hana_ic_list_bullets_fill),
    Rows("rows", R.drawable.hana_ic_rows, R.drawable.hana_ic_rows_bold, R.drawable.hana_ic_rows_fill),
    Crown("crown", R.drawable.hana_ic_crown, R.drawable.hana_ic_crown_bold, R.drawable.hana_ic_crown_fill),
    Flask("flask", R.drawable.hana_ic_flask, R.drawable.hana_ic_flask_bold, R.drawable.hana_ic_flask_fill),
    Gavel("gavel", R.drawable.hana_ic_gavel, R.drawable.hana_ic_gavel_bold, R.drawable.hana_ic_gavel_fill),
    Vote("vote", R.drawable.hana_ic_vote, R.drawable.hana_ic_vote_bold, R.drawable.hana_ic_vote_fill),
    Tag("tag", R.drawable.hana_ic_tag, R.drawable.hana_ic_tag_bold, R.drawable.hana_ic_tag_fill),
    Briefcase("briefcase", R.drawable.hana_ic_briefcase, R.drawable.hana_ic_briefcase_bold, R.drawable.hana_ic_briefcase_fill),
    Wallet("wallet", R.drawable.hana_ic_wallet, R.drawable.hana_ic_wallet_bold, R.drawable.hana_ic_wallet_fill),
    Package("package", R.drawable.hana_ic_package, R.drawable.hana_ic_package_bold, R.drawable.hana_ic_package_fill),
    Puzzle("puzzle", R.drawable.hana_ic_puzzle, R.drawable.hana_ic_puzzle_bold, R.drawable.hana_ic_puzzle_fill),
    Wrench("wrench", R.drawable.hana_ic_wrench, R.drawable.hana_ic_wrench_bold, R.drawable.hana_ic_wrench_fill),
    Hand("hand", R.drawable.hana_ic_hand, R.drawable.hana_ic_hand_bold, R.drawable.hana_ic_hand_fill),
    HandTap("hand-tap", R.drawable.hana_ic_hand_tap, R.drawable.hana_ic_hand_tap_bold, R.drawable.hana_ic_hand_tap_fill),
    Keyboard("keyboard", R.drawable.hana_ic_keyboard, R.drawable.hana_ic_keyboard_bold, R.drawable.hana_ic_keyboard_fill),
    Translate("translate", R.drawable.hana_ic_translate, R.drawable.hana_ic_translate_bold, R.drawable.hana_ic_translate_fill),
    Confetti("confetti", R.drawable.hana_ic_confetti, R.drawable.hana_ic_confetti_bold, R.drawable.hana_ic_confetti_fill),
    ForkKnife("fork-knife", R.drawable.hana_ic_fork_knife, R.drawable.hana_ic_fork_knife_bold, R.drawable.hana_ic_fork_knife_fill),
    PictureInPicture("picture-in-picture", R.drawable.hana_ic_picture_in_picture, R.drawable.hana_ic_picture_in_picture_bold, R.drawable.hana_ic_picture_in_picture_fill),
    SystemUpdate("system-update", R.drawable.hana_ic_system_update, R.drawable.hana_ic_system_update_bold, R.drawable.hana_ic_system_update_fill),
    Car("car", R.drawable.hana_ic_car, R.drawable.hana_ic_car_bold, R.drawable.hana_ic_car_fill),
    Taxi("taxi", R.drawable.hana_ic_taxi, R.drawable.hana_ic_taxi_bold, R.drawable.hana_ic_taxi_fill),
    Bus("bus", R.drawable.hana_ic_bus, R.drawable.hana_ic_bus_bold, R.drawable.hana_ic_bus_fill),
    Train("train", R.drawable.hana_ic_train, R.drawable.hana_ic_train_bold, R.drawable.hana_ic_train_fill),
    Subway("subway", R.drawable.hana_ic_subway, R.drawable.hana_ic_subway_bold, R.drawable.hana_ic_subway_fill),
    Tram("tram", R.drawable.hana_ic_tram, R.drawable.hana_ic_tram_bold, R.drawable.hana_ic_tram_fill),
    Airplane("airplane", R.drawable.hana_ic_airplane, R.drawable.hana_ic_airplane_bold, R.drawable.hana_ic_airplane_fill),
    Bicycle("bicycle", R.drawable.hana_ic_bicycle, R.drawable.hana_ic_bicycle_bold, R.drawable.hana_ic_bicycle_fill),
    Motorcycle("motorcycle", R.drawable.hana_ic_motorcycle, R.drawable.hana_ic_motorcycle_bold, R.drawable.hana_ic_motorcycle_fill),
    Boat("boat", R.drawable.hana_ic_boat, R.drawable.hana_ic_boat_bold, R.drawable.hana_ic_boat_fill),
    Walk("walk", R.drawable.hana_ic_walk, R.drawable.hana_ic_walk_bold, R.drawable.hana_ic_walk_fill),
    Run("run", R.drawable.hana_ic_run, R.drawable.hana_ic_run_bold, R.drawable.hana_ic_run_fill),
    Ski("ski", R.drawable.hana_ic_ski, R.drawable.hana_ic_ski_bold, R.drawable.hana_ic_ski_fill),
    ShareIos("share-ios", R.drawable.hana_ic_share_ios, R.drawable.hana_ic_share_ios_bold, R.drawable.hana_ic_share_ios_fill),
    Sort("sort", R.drawable.hana_ic_sort, R.drawable.hana_ic_sort_bold, R.drawable.hana_ic_sort_fill),
    CalendarDots("calendar-dots", R.drawable.hana_ic_calendar_dots, R.drawable.hana_ic_calendar_dots_bold, R.drawable.hana_ic_calendar_dots_fill),
    Note("note", R.drawable.hana_ic_note, R.drawable.hana_ic_note_bold, R.drawable.hana_ic_note_fill),
    Code("code", R.drawable.hana_ic_code, R.drawable.hana_ic_code_bold, R.drawable.hana_ic_code_fill),
    Terminal("terminal", R.drawable.hana_ic_terminal, R.drawable.hana_ic_terminal_bold, R.drawable.hana_ic_terminal_fill),
    ImageBroken("image-broken", R.drawable.hana_ic_image_broken, R.drawable.hana_ic_image_broken_bold, R.drawable.hana_ic_image_broken_fill),
    ;

    @DrawableRes
    fun drawableRes(weight: HIconWeight = HIconWeight.Regular): Int = when (weight) {
        HIconWeight.Regular -> regularRes
        HIconWeight.Bold -> boldRes
        HIconWeight.Fill -> fillRes
    }

    companion object {
        private val byRaw: Map<String, HIconName> by lazy { entries.associateBy { it.rawValue } }
        private val byAlias: Map<String, HIconName> by lazy {
            buildMap {
                putIfAbsent("arrow-left", ArrowLeft)
                putIfAbsent("arrowleft", ArrowLeft)
                putIfAbsent("arrowback", ArrowLeft)
                putIfAbsent("arrow-right", ArrowRight)
                putIfAbsent("arrowright", ArrowRight)
                putIfAbsent("arrowforward", ArrowRight)
                putIfAbsent("arrow-up", ArrowUp)
                putIfAbsent("arrowup", ArrowUp)
                putIfAbsent("arrowupward", ArrowUp)
                putIfAbsent("arrow-down", ArrowDown)
                putIfAbsent("arrowdown", ArrowDown)
                putIfAbsent("arrowdownward", ArrowDown)
                putIfAbsent("arrow-up-left", ArrowUpLeft)
                putIfAbsent("northwest", ArrowUpLeft)
                putIfAbsent("arrow-up-right", ArrowUpRight)
                putIfAbsent("chevron-left", ChevronLeft)
                putIfAbsent("caret-left", ChevronLeft)
                putIfAbsent("chevronleft", ChevronLeft)
                putIfAbsent("keyboardarrowleft", ChevronLeft)
                putIfAbsent("caretleft", ChevronLeft)
                putIfAbsent("chevron-right", ChevronRight)
                putIfAbsent("caret-right", ChevronRight)
                putIfAbsent("chevronright", ChevronRight)
                putIfAbsent("keyboardarrowright", ChevronRight)
                putIfAbsent("caretright", ChevronRight)
                putIfAbsent("chevron-up", ChevronUp)
                putIfAbsent("caret-up", ChevronUp)
                putIfAbsent("chevronup", ChevronUp)
                putIfAbsent("expandless", ChevronUp)
                putIfAbsent("caretup", ChevronUp)
                putIfAbsent("chevron-down", ChevronDown)
                putIfAbsent("caret-down", ChevronDown)
                putIfAbsent("chevrondown", ChevronDown)
                putIfAbsent("expandmore", ChevronDown)
                putIfAbsent("keyboardarrowdown", ChevronDown)
                putIfAbsent("caretdown", ChevronDown)
                putIfAbsent("chevron-up-down", ChevronUpDown)
                putIfAbsent("caret-up-down", ChevronUpDown)
                putIfAbsent("chevronsupdown", ChevronUpDown)
                putIfAbsent("caretupdown", ChevronUpDown)
                putIfAbsent("external-link", ExternalLink)
                putIfAbsent("arrow-square-out", ExternalLink)
                putIfAbsent("externallink", ExternalLink)
                putIfAbsent("openinnew", ExternalLink)
                putIfAbsent("arrowsquareout", ExternalLink)
                putIfAbsent("expand", Expand)
                putIfAbsent("arrows-out-simple", Expand)
                putIfAbsent("openinfull", Expand)
                putIfAbsent("fullscreen", Expand)
                putIfAbsent("maximize", Expand)
                putIfAbsent("collapse", Collapse)
                putIfAbsent("arrows-in-simple", Collapse)
                putIfAbsent("fullscreenexit", Collapse)
                putIfAbsent("minimize", Collapse)
                putIfAbsent("reply", Reply)
                putIfAbsent("arrow-bend-up-left", Reply)
                putIfAbsent("reply", Reply)
                putIfAbsent("forward", Forward)
                putIfAbsent("arrow-bend-up-right", Forward)
                putIfAbsent("forward", Forward)
                putIfAbsent("undo", Undo)
                putIfAbsent("arrow-u-up-left", Undo)
                putIfAbsent("undo", Undo)
                putIfAbsent("undo2", Undo)
                putIfAbsent("redo", Redo)
                putIfAbsent("arrow-u-up-right", Redo)
                putIfAbsent("redo", Redo)
                putIfAbsent("refresh", Refresh)
                putIfAbsent("arrow-clockwise", Refresh)
                putIfAbsent("refreshcw", Refresh)
                putIfAbsent("refresh", Refresh)
                putIfAbsent("arrowclockwise", Refresh)
                putIfAbsent("reset", Reset)
                putIfAbsent("arrow-counter-clockwise", Reset)
                putIfAbsent("rotateccw", Reset)
                putIfAbsent("replay", Reset)
                putIfAbsent("restartalt", Reset)
                putIfAbsent("restore", Reset)
                putIfAbsent("archiverestore", Reset)
                putIfAbsent("arrowcounterclockwise", Reset)
                putIfAbsent("repeat", Repeat)
                putIfAbsent("repeat2", Repeat)
                putIfAbsent("branch", Branch)
                putIfAbsent("git-branch", Branch)
                putIfAbsent("gitbranch", Branch)
                putIfAbsent("callsplit", Branch)
                putIfAbsent("altroute", Branch)
                putIfAbsent("drag-handle", DragHandle)
                putIfAbsent("dots-six-vertical", DragHandle)
                putIfAbsent("dragindicator", DragHandle)
                putIfAbsent("gripvertical", DragHandle)
                putIfAbsent("add", Add)
                putIfAbsent("plus", Add)
                putIfAbsent("plus", Add)
                putIfAbsent("add", Add)
                putIfAbsent("remove", Remove)
                putIfAbsent("minus", Remove)
                putIfAbsent("minus", Remove)
                putIfAbsent("minusicon", Remove)
                putIfAbsent("remove", Remove)
                putIfAbsent("close", Close)
                putIfAbsent("x", Close)
                putIfAbsent("x", Close)
                putIfAbsent("close", Close)
                putIfAbsent("xicon", Close)
                putIfAbsent("check", Check)
                putIfAbsent("check", Check)
                putIfAbsent("done", Check)
                putIfAbsent("checkicon", Check)
                putIfAbsent("check-double", CheckDouble)
                putIfAbsent("checks", CheckDouble)
                putIfAbsent("checkcheck", CheckDouble)
                putIfAbsent("doneall", CheckDouble)
                putIfAbsent("search", Search)
                putIfAbsent("magnifying-glass", Search)
                putIfAbsent("search", Search)
                putIfAbsent("searchicon", Search)
                putIfAbsent("magnifyingglass", Search)
                putIfAbsent("edit", Edit)
                putIfAbsent("pencil-simple", Edit)
                putIfAbsent("pencil", Edit)
                putIfAbsent("edit", Edit)
                putIfAbsent("pencilsimple", Edit)
                putIfAbsent("compose", Compose)
                putIfAbsent("note-pencil", Compose)
                putIfAbsent("squarepen", Compose)
                putIfAbsent("editnote", Compose)
                putIfAbsent("delete", Delete)
                putIfAbsent("trash", Delete)
                putIfAbsent("trash", Delete)
                putIfAbsent("trash2", Delete)
                putIfAbsent("delete", Delete)
                putIfAbsent("delete-sweep", DeleteSweep)
                putIfAbsent("broom", DeleteSweep)
                putIfAbsent("deletesweep", DeleteSweep)
                putIfAbsent("clear", DeleteSweep)
                putIfAbsent("copy", Copy)
                putIfAbsent("copy", Copy)
                putIfAbsent("contentcopy", Copy)
                putIfAbsent("cut", Cut)
                putIfAbsent("scissors", Cut)
                putIfAbsent("scissors", Cut)
                putIfAbsent("contentcut", Cut)
                putIfAbsent("paste", Paste)
                putIfAbsent("clipboard", Paste)
                putIfAbsent("contentpaste", Paste)
                putIfAbsent("clipboard", Paste)
                putIfAbsent("clipboard-check", ClipboardCheck)
                putIfAbsent("clipboard-text", ClipboardCheck)
                putIfAbsent("clipboardcheck", ClipboardCheck)
                putIfAbsent("factcheck", ClipboardCheck)
                putIfAbsent("save", Save)
                putIfAbsent("floppy-disk", Save)
                putIfAbsent("save", Save)
                putIfAbsent("download", Download)
                putIfAbsent("download-simple", Download)
                putIfAbsent("download", Download)
                putIfAbsent("downloadsimple", Download)
                putIfAbsent("upload", Upload)
                putIfAbsent("upload-simple", Upload)
                putIfAbsent("upload", Upload)
                putIfAbsent("uploadsimple", Upload)
                putIfAbsent("share", Share)
                putIfAbsent("share-network", Share)
                putIfAbsent("share2", Share)
                putIfAbsent("sharenetwork", Share)
                putIfAbsent("send", Send)
                putIfAbsent("paper-plane-right", Send)
                putIfAbsent("send", Send)
                putIfAbsent("attach", Attach)
                putIfAbsent("paperclip", Attach)
                putIfAbsent("paperclip", Attach)
                putIfAbsent("attachfile", Attach)
                putIfAbsent("link", Link)
                putIfAbsent("link", Link)
                putIfAbsent("link2", Link)
                putIfAbsent("more-horizontal", MoreHorizontal)
                putIfAbsent("dots-three", MoreHorizontal)
                putIfAbsent("ellipsis", MoreHorizontal)
                putIfAbsent("morehoriz", MoreHorizontal)
                putIfAbsent("dotsthree", MoreHorizontal)
                putIfAbsent("more-vertical", MoreVertical)
                putIfAbsent("dots-three-vertical", MoreVertical)
                putIfAbsent("ellipsisvertical", MoreVertical)
                putIfAbsent("morevert", MoreVertical)
                putIfAbsent("menu", Menu)
                putIfAbsent("list", Menu)
                putIfAbsent("menu", Menu)
                putIfAbsent("list", Menu)
                putIfAbsent("menu-open", MenuOpen)
                putIfAbsent("sidebar-simple", MenuOpen)
                putIfAbsent("menuopen", MenuOpen)
                putIfAbsent("panelleft", MenuOpen)
                putIfAbsent("panellefticon", MenuOpen)
                putIfAbsent("panelleftopen", MenuOpen)
                putIfAbsent("panelleftclose", MenuOpen)
                putIfAbsent("viewsidebar", MenuOpen)
                putIfAbsent("filter", Filter)
                putIfAbsent("funnel", Filter)
                putIfAbsent("filter", Filter)
                putIfAbsent("filteralt", Filter)
                putIfAbsent("sliders", Sliders)
                putIfAbsent("sliders", Sliders)
                putIfAbsent("tune", Sliders)
                putIfAbsent("sliders-horizontal", SlidersHorizontal)
                putIfAbsent("slidershorizontal", SlidersHorizontal)
                putIfAbsent("settings2", SlidersHorizontal)
                putIfAbsent("log-in", LogIn)
                putIfAbsent("sign-in", LogIn)
                putIfAbsent("login", LogIn)
                putIfAbsent("login", LogIn)
                putIfAbsent("log-out", LogOut)
                putIfAbsent("sign-out", LogOut)
                putIfAbsent("logout", LogOut)
                putIfAbsent("logout", LogOut)
                putIfAbsent("archive", Archive)
                putIfAbsent("archive", Archive)
                putIfAbsent("play", Play)
                putIfAbsent("play", Play)
                putIfAbsent("playarrow", Play)
                putIfAbsent("pause", Pause)
                putIfAbsent("pause", Pause)
                putIfAbsent("stop", Stop)
                putIfAbsent("stop", Stop)
                putIfAbsent("square", Stop)
                putIfAbsent("play-circle", PlayCircle)
                putIfAbsent("playcircleoutline", PlayCircle)
                putIfAbsent("stop-circle", StopCircle)
                putIfAbsent("stopcircle", StopCircle)
                putIfAbsent("fast-forward", FastForward)
                putIfAbsent("fastforward", FastForward)
                putIfAbsent("rewind", Rewind)
                putIfAbsent("rewind", Rewind)
                putIfAbsent("fastrewind", Rewind)
                putIfAbsent("star", Star)
                putIfAbsent("star", Star)
                putIfAbsent("starborder", Star)
                putIfAbsent("bookmark", Bookmark)
                putIfAbsent("bookmark-simple", Bookmark)
                putIfAbsent("bookmark", Bookmark)
                putIfAbsent("bookmarksimple", Bookmark)
                putIfAbsent("bookmarkborder", Bookmark)
                putIfAbsent("pin", Pin)
                putIfAbsent("push-pin", Pin)
                putIfAbsent("pin", Pin)
                putIfAbsent("pushpin", Pin)
                putIfAbsent("pinoutlined", Pin)
                putIfAbsent("heart", Heart)
                putIfAbsent("favorite", Heart)
                putIfAbsent("favoriteborder", Heart)
                putIfAbsent("heart", Heart)
                putIfAbsent("eye", Eye)
                putIfAbsent("eye", Eye)
                putIfAbsent("visibility", Eye)
                putIfAbsent("eye-off", EyeOff)
                putIfAbsent("eye-slash", EyeOff)
                putIfAbsent("eyeoff", EyeOff)
                putIfAbsent("visibilityoff", EyeOff)
                putIfAbsent("lock", Lock)
                putIfAbsent("lock", Lock)
                putIfAbsent("unlock", Unlock)
                putIfAbsent("lock-open", Unlock)
                putIfAbsent("unlock", Unlock)
                putIfAbsent("lockopen", Unlock)
                putIfAbsent("key", Key)
                putIfAbsent("key", Key)
                putIfAbsent("keyround", Key)
                putIfAbsent("power", Power)
                putIfAbsent("power", Power)
                putIfAbsent("info", Info)
                putIfAbsent("info", Info)
                putIfAbsent("infoicon", Info)
                putIfAbsent("help", Help)
                putIfAbsent("question", Help)
                putIfAbsent("questionmark", Help)
                putIfAbsent("helpcircle", Help)
                putIfAbsent("help", Help)
                putIfAbsent("warning", Warning)
                putIfAbsent("trianglealert", Warning)
                putIfAbsent("alerttriangle", Warning)
                putIfAbsent("warning", Warning)
                putIfAbsent("warning-circle", WarningCircle)
                putIfAbsent("alertcircle", WarningCircle)
                putIfAbsent("circlealert", WarningCircle)
                putIfAbsent("erroroutline", WarningCircle)
                putIfAbsent("error", WarningCircle)
                putIfAbsent("warning-octagon", WarningOctagon)
                putIfAbsent("octagonx", WarningOctagon)
                putIfAbsent("octagonxicon", WarningOctagon)
                putIfAbsent("report", WarningOctagon)
                putIfAbsent("check-circle", CheckCircle)
                putIfAbsent("checkcircle", CheckCircle)
                putIfAbsent("checkcircle2", CheckCircle)
                putIfAbsent("circlecheck", CheckCircle)
                putIfAbsent("circlecheckicon", CheckCircle)
                putIfAbsent("taskalt", CheckCircle)
                putIfAbsent("x-circle", XCircle)
                putIfAbsent("circlex", XCircle)
                putIfAbsent("cancel", XCircle)
                putIfAbsent("xcircle", XCircle)
                putIfAbsent("minus-circle", MinusCircle)
                putIfAbsent("removecircleoutline", MinusCircle)
                putIfAbsent("plus-circle", PlusCircle)
                putIfAbsent("addcircle", PlusCircle)
                putIfAbsent("circle", Circle)
                putIfAbsent("circle", Circle)
                putIfAbsent("circleicon", Circle)
                putIfAbsent("radiobuttonunchecked", Circle)
                putIfAbsent("prohibit", Prohibit)
                putIfAbsent("circleslash", Prohibit)
                putIfAbsent("block", Prohibit)
                putIfAbsent("circleoff", Prohibit)
                putIfAbsent("ban", Prohibit)
                putIfAbsent("spinner", Spinner)
                putIfAbsent("circle-notch", Spinner)
                putIfAbsent("loader2", Spinner)
                putIfAbsent("loadercircle", Spinner)
                putIfAbsent("loader2icon", Spinner)
                putIfAbsent("circlenotch", Spinner)
                putIfAbsent("shield-check", ShieldCheck)
                putIfAbsent("verifieduser", ShieldCheck)
                putIfAbsent("shieldcheck", ShieldCheck)
                putIfAbsent("shield-warning", ShieldWarning)
                putIfAbsent("shieldalert", ShieldWarning)
                putIfAbsent("home", Home)
                putIfAbsent("house", Home)
                putIfAbsent("home", Home)
                putIfAbsent("house", Home)
                putIfAbsent("settings", Settings)
                putIfAbsent("gear", Settings)
                putIfAbsent("settings", Settings)
                putIfAbsent("gear", Settings)
                putIfAbsent("bell", Bell)
                putIfAbsent("bell", Bell)
                putIfAbsent("notifications", Bell)
                putIfAbsent("bell-off", BellOff)
                putIfAbsent("bell-slash", BellOff)
                putIfAbsent("belloff", BellOff)
                putIfAbsent("notificationsoff", BellOff)
                putIfAbsent("calendar", Calendar)
                putIfAbsent("calendar", Calendar)
                putIfAbsent("event", Calendar)
                putIfAbsent("calendarmonth", Calendar)
                putIfAbsent("calendar-check", CalendarCheck)
                putIfAbsent("calendarcheck", CalendarCheck)
                putIfAbsent("eventavailable", CalendarCheck)
                putIfAbsent("calendar-plus", CalendarPlus)
                putIfAbsent("calendarplus", CalendarPlus)
                putIfAbsent("calendar-x", CalendarX)
                putIfAbsent("calendarx", CalendarX)
                putIfAbsent("clock", Clock)
                putIfAbsent("clock", Clock)
                putIfAbsent("schedule", Clock)
                putIfAbsent("timer", Timer)
                putIfAbsent("timer", Timer)
                putIfAbsent("history", History)
                putIfAbsent("clock-counter-clockwise", History)
                putIfAbsent("history", History)
                putIfAbsent("historytoggleoff", History)
                putIfAbsent("user", User)
                putIfAbsent("user", User)
                putIfAbsent("person", User)
                putIfAbsent("user-circle", UserCircle)
                putIfAbsent("accountcircle", UserCircle)
                putIfAbsent("circleuser", UserCircle)
                putIfAbsent("users", Users)
                putIfAbsent("users", Users)
                putIfAbsent("group", Users)
                putIfAbsent("chat", Chat)
                putIfAbsent("chat-circle", Chat)
                putIfAbsent("chatcircle", Chat)
                putIfAbsent("messagecircle", Chat)
                putIfAbsent("chatbubble", Chat)
                putIfAbsent("chatbubbleoutline", Chat)
                putIfAbsent("chat-square", ChatSquare)
                putIfAbsent("chat", ChatSquare)
                putIfAbsent("messagesquare", ChatSquare)
                putIfAbsent("chat-dashed", ChatDashed)
                putIfAbsent("chat-circle-dots", ChatDashed)
                putIfAbsent("messagecircledashed", ChatDashed)
                putIfAbsent("chats", Chats)
                putIfAbsent("messagessquare", Chats)
                putIfAbsent("forum", Chats)
                putIfAbsent("chat-text", ChatText)
                putIfAbsent("feedback", ChatText)
                putIfAbsent("messagesquaretext", ChatText)
                putIfAbsent("file", File)
                putIfAbsent("file", File)
                putIfAbsent("file-text", FileText)
                putIfAbsent("filetext", FileText)
                putIfAbsent("description", FileText)
                putIfAbsent("folder", Folder)
                putIfAbsent("folder", Folder)
                putIfAbsent("image", Image)
                putIfAbsent("image", Image)
                putIfAbsent("images", Images)
                putIfAbsent("photolibrary", Images)
                putIfAbsent("images", Images)
                putIfAbsent("camera", Camera)
                putIfAbsent("photocamera", Camera)
                putIfAbsent("camera", Camera)
                putIfAbsent("video", Video)
                putIfAbsent("video-camera", Video)
                putIfAbsent("video", Video)
                putIfAbsent("videocam", Video)
                putIfAbsent("film", Film)
                putIfAbsent("film-strip", Film)
                putIfAbsent("film", Film)
                putIfAbsent("movie", Film)
                putIfAbsent("film-slate", FilmSlate)
                putIfAbsent("clapperboard", FilmSlate)
                putIfAbsent("monitor-play", MonitorPlay)
                putIfAbsent("ondemandvideo", MonitorPlay)
                putIfAbsent("smartdisplay", MonitorPlay)
                putIfAbsent("slideshow", MonitorPlay)
                putIfAbsent("videolibrary", MonitorPlay)
                putIfAbsent("tv", Tv)
                putIfAbsent("television-simple", Tv)
                putIfAbsent("tv", Tv)
                putIfAbsent("monitor", Monitor)
                putIfAbsent("monitor", Monitor)
                putIfAbsent("desktop", Desktop)
                putIfAbsent("desktop", Desktop)
                putIfAbsent("phone", Phone)
                putIfAbsent("call", Phone)
                putIfAbsent("phone", Phone)
                putIfAbsent("phone-off", PhoneOff)
                putIfAbsent("phone-disconnect", PhoneOff)
                putIfAbsent("callend", PhoneOff)
                putIfAbsent("phoneoff", PhoneOff)
                putIfAbsent("microphone", Microphone)
                putIfAbsent("mic", Microphone)
                putIfAbsent("microphone", Microphone)
                putIfAbsent("microphone-off", MicrophoneOff)
                putIfAbsent("microphone-slash", MicrophoneOff)
                putIfAbsent("micoff", MicrophoneOff)
                putIfAbsent("volume", Volume)
                putIfAbsent("speaker-high", Volume)
                putIfAbsent("volumeup", Volume)
                putIfAbsent("volume2", Volume)
                putIfAbsent("volume-off", VolumeOff)
                putIfAbsent("speaker-slash", VolumeOff)
                putIfAbsent("volumeoff", VolumeOff)
                putIfAbsent("volumex", VolumeOff)
                putIfAbsent("waveform", Waveform)
                putIfAbsent("graphiceq", Waveform)
                putIfAbsent("audiolines", Waveform)
                putIfAbsent("broadcast", Broadcast)
                putIfAbsent("radio", Broadcast)
                putIfAbsent("podcasts", Broadcast)
                putIfAbsent("rss", Rss)
                putIfAbsent("rssfeed", Rss)
                putIfAbsent("rss", Rss)
                putIfAbsent("megaphone", Megaphone)
                putIfAbsent("campaign", Megaphone)
                putIfAbsent("megaphone", Megaphone)
                putIfAbsent("inbox", Inbox)
                putIfAbsent("tray", Inbox)
                putIfAbsent("inbox", Inbox)
                putIfAbsent("mail", Mail)
                putIfAbsent("envelope", Mail)
                putIfAbsent("mail", Mail)
                putIfAbsent("email", Mail)
                putIfAbsent("mail-open", MailOpen)
                putIfAbsent("envelope-open", MailOpen)
                putIfAbsent("drafts", MailOpen)
                putIfAbsent("mailopen", MailOpen)
                putIfAbsent("book-open", BookOpen)
                putIfAbsent("bookopen", BookOpen)
                putIfAbsent("menubook", BookOpen)
                putIfAbsent("lightbulb", Lightbulb)
                putIfAbsent("lightbulb", Lightbulb)
                putIfAbsent("lightning", Lightning)
                putIfAbsent("zap", Lightning)
                putIfAbsent("bolt", Lightning)
                putIfAbsent("lightning", Lightning)
                putIfAbsent("flame", Flame)
                putIfAbsent("flame", Flame)
                putIfAbsent("localfiredepartment", Flame)
                putIfAbsent("snowflake", Snowflake)
                putIfAbsent("snowflake", Snowflake)
                putIfAbsent("wind", Wind)
                putIfAbsent("wind", Wind)
                putIfAbsent("drop", Drop)
                putIfAbsent("drop", Drop)
                putIfAbsent("droplet", Drop)
                putIfAbsent("waterdrop", Drop)
                putIfAbsent("thermometer", Thermometer)
                putIfAbsent("thermometer", Thermometer)
                putIfAbsent("sun", Sun)
                putIfAbsent("sun", Sun)
                putIfAbsent("lightmode", Sun)
                putIfAbsent("moon", Moon)
                putIfAbsent("moon", Moon)
                putIfAbsent("darkmode", Moon)
                putIfAbsent("sparkle", Sparkle)
                putIfAbsent("sparkles", Sparkle)
                putIfAbsent("autoawesome", Sparkle)
                putIfAbsent("robot", Robot)
                putIfAbsent("bot", Robot)
                putIfAbsent("smarttoy", Robot)
                putIfAbsent("cpu", Cpu)
                putIfAbsent("cpu", Cpu)
                putIfAbsent("memory", Cpu)
                putIfAbsent("database", Database)
                putIfAbsent("database", Database)
                putIfAbsent("storage", Database)
                putIfAbsent("hard-drive", HardDrive)
                putIfAbsent("harddrive", HardDrive)
                putIfAbsent("hard-drives", HardDrives)
                putIfAbsent("dns", HardDrives)
                putIfAbsent("server", HardDrives)
                putIfAbsent("router", Router)
                putIfAbsent("network", Router)
                putIfAbsent("router", Router)
                putIfAbsent("plug", Plug)
                putIfAbsent("plug", Plug)
                putIfAbsent("cable", Plug)
                putIfAbsent("battery", Battery)
                putIfAbsent("battery-full", Battery)
                putIfAbsent("battery", Battery)
                putIfAbsent("batteryfull", Battery)
                putIfAbsent("wifi", Wifi)
                putIfAbsent("wifi-high", Wifi)
                putIfAbsent("wifi", Wifi)
                putIfAbsent("wifi-off", WifiOff)
                putIfAbsent("wifi-slash", WifiOff)
                putIfAbsent("wifioff", WifiOff)
                putIfAbsent("wifislash", WifiOff)
                putIfAbsent("cloud-download", CloudDownload)
                putIfAbsent("cloud-arrow-down", CloudDownload)
                putIfAbsent("clouddownload", CloudDownload)
                putIfAbsent("cloud-off", CloudOff)
                putIfAbsent("cloud-slash", CloudOff)
                putIfAbsent("cloudoff", CloudOff)
                putIfAbsent("globe", Globe)
                putIfAbsent("public", Globe)
                putIfAbsent("globe", Globe)
                putIfAbsent("language", Globe)
                putIfAbsent("compass", Compass)
                putIfAbsent("compass", Compass)
                putIfAbsent("explore", Compass)
                putIfAbsent("crosshair", Crosshair)
                putIfAbsent("crosshair", Crosshair)
                putIfAbsent("mylocation", Crosshair)
                putIfAbsent("map-pin", MapPin)
                putIfAbsent("place", MapPin)
                putIfAbsent("mappin", MapPin)
                putIfAbsent("locationon", MapPin)
                putIfAbsent("radar", Radar)
                putIfAbsent("target", Radar)
                putIfAbsent("radar", Radar)
                putIfAbsent("activity", Activity)
                putIfAbsent("pulse", Activity)
                putIfAbsent("activity", Activity)
                putIfAbsent("heartbeat", Heartbeat)
                putIfAbsent("monitorheart", Heartbeat)
                putIfAbsent("heartpulse", Heartbeat)
                putIfAbsent("chart-pie", ChartPie)
                putIfAbsent("chart-pie-slice", ChartPie)
                putIfAbsent("datausage", ChartPie)
                putIfAbsent("piechart", ChartPie)
                putIfAbsent("chart-bar", ChartBar)
                putIfAbsent("barchart", ChartBar)
                putIfAbsent("chartcolumn", ChartBar)
                putIfAbsent("chart-line", ChartLine)
                putIfAbsent("linechart", ChartLine)
                putIfAbsent("showchart", ChartLine)
                putIfAbsent("trendingup", ChartLine)
                putIfAbsent("grid", Grid)
                putIfAbsent("squares-four", Grid)
                putIfAbsent("layoutgrid", Grid)
                putIfAbsent("grid2x2", Grid)
                putIfAbsent("dashboard", Grid)
                putIfAbsent("apps", Grid)
                putIfAbsent("widgets", Grid)
                putIfAbsent("squaresfour", Grid)
                putIfAbsent("grid-nine", GridNine)
                putIfAbsent("grid3x3", GridNine)
                putIfAbsent("list-checks", ListChecks)
                putIfAbsent("listchecks", ListChecks)
                putIfAbsent("listtodo", ListChecks)
                putIfAbsent("checklist", ListChecks)
                putIfAbsent("list-bullets", ListBullets)
                putIfAbsent("viewlist", ListBullets)
                putIfAbsent("listalt", ListBullets)
                putIfAbsent("rows", Rows)
                putIfAbsent("viewagenda", Rows)
                putIfAbsent("rows", Rows)
                putIfAbsent("crown", Crown)
                putIfAbsent("crown", Crown)
                putIfAbsent("workspacepremium", Crown)
                putIfAbsent("flask", Flask)
                putIfAbsent("flaskconical", Flask)
                putIfAbsent("science", Flask)
                putIfAbsent("gavel", Gavel)
                putIfAbsent("gavel", Gavel)
                putIfAbsent("vote", Vote)
                putIfAbsent("check-square", Vote)
                putIfAbsent("vote", Vote)
                putIfAbsent("howtovote", Vote)
                putIfAbsent("tag", Tag)
                putIfAbsent("sell", Tag)
                putIfAbsent("tag", Tag)
                putIfAbsent("briefcase", Briefcase)
                putIfAbsent("work", Briefcase)
                putIfAbsent("briefcase", Briefcase)
                putIfAbsent("wallet", Wallet)
                putIfAbsent("accountbalancewallet", Wallet)
                putIfAbsent("wallet", Wallet)
                putIfAbsent("package", Package)
                putIfAbsent("inventory", Package)
                putIfAbsent("package", Package)
                putIfAbsent("puzzle", Puzzle)
                putIfAbsent("puzzle-piece", Puzzle)
                putIfAbsent("extension", Puzzle)
                putIfAbsent("puzzle", Puzzle)
                putIfAbsent("wrench", Wrench)
                putIfAbsent("build", Wrench)
                putIfAbsent("wrench", Wrench)
                putIfAbsent("hand", Hand)
                putIfAbsent("pantool", Hand)
                putIfAbsent("hand", Hand)
                putIfAbsent("hand-tap", HandTap)
                putIfAbsent("touchapp", HandTap)
                putIfAbsent("pointer", HandTap)
                putIfAbsent("keyboard", Keyboard)
                putIfAbsent("keyboard", Keyboard)
                putIfAbsent("translate", Translate)
                putIfAbsent("translate", Translate)
                putIfAbsent("languages", Translate)
                putIfAbsent("confetti", Confetti)
                putIfAbsent("celebration", Confetti)
                putIfAbsent("partypopper", Confetti)
                putIfAbsent("fork-knife", ForkKnife)
                putIfAbsent("restaurant", ForkKnife)
                putIfAbsent("utensilscrossed", ForkKnife)
                putIfAbsent("picture-in-picture", PictureInPicture)
                putIfAbsent("pictureinpicturealt", PictureInPicture)
                putIfAbsent("system-update", SystemUpdate)
                putIfAbsent("arrow-circle-down", SystemUpdate)
                putIfAbsent("systemupdate", SystemUpdate)
                putIfAbsent("car", Car)
                putIfAbsent("directionscar", Car)
                putIfAbsent("car", Car)
                putIfAbsent("taxi", Taxi)
                putIfAbsent("localtaxi", Taxi)
                putIfAbsent("bus", Bus)
                putIfAbsent("directionsbus", Bus)
                putIfAbsent("bus", Bus)
                putIfAbsent("train", Train)
                putIfAbsent("directionstransit", Train)
                putIfAbsent("train", Train)
                putIfAbsent("subway", Subway)
                putIfAbsent("subway", Subway)
                putIfAbsent("trainfront", Subway)
                putIfAbsent("tram", Tram)
                putIfAbsent("tram", Tram)
                putIfAbsent("airplane", Airplane)
                putIfAbsent("flight", Airplane)
                putIfAbsent("plane", Airplane)
                putIfAbsent("airplanetilt", Airplane)
                putIfAbsent("bicycle", Bicycle)
                putIfAbsent("directionsbike", Bicycle)
                putIfAbsent("bike", Bicycle)
                putIfAbsent("motorcycle", Motorcycle)
                putIfAbsent("twowheeler", Motorcycle)
                putIfAbsent("boat", Boat)
                putIfAbsent("directionsboat", Boat)
                putIfAbsent("ship", Boat)
                putIfAbsent("walk", Walk)
                putIfAbsent("person-simple-walk", Walk)
                putIfAbsent("directionswalk", Walk)
                putIfAbsent("footprints", Walk)
                putIfAbsent("run", Run)
                putIfAbsent("person-simple-run", Run)
                putIfAbsent("directionsrun", Run)
                putIfAbsent("ski", Ski)
                putIfAbsent("person-simple-ski", Ski)
                putIfAbsent("downhillskiing", Ski)
                putIfAbsent("share-ios", ShareIos)
                putIfAbsent("export", ShareIos)
                putIfAbsent("iosshare", ShareIos)
                putIfAbsent("shareios", ShareIos)
                putIfAbsent("sort", Sort)
                putIfAbsent("arrows-down-up", Sort)
                putIfAbsent("arrowupdown", Sort)
                putIfAbsent("swapvert", Sort)
                putIfAbsent("calendar-dots", CalendarDots)
                putIfAbsent("calendardays", CalendarDots)
                putIfAbsent("note", Note)
                putIfAbsent("stickynote", Note)
                putIfAbsent("note", Note)
                putIfAbsent("code", Code)
                putIfAbsent("code", Code)
                putIfAbsent("terminal", Terminal)
                putIfAbsent("terminal-window", Terminal)
                putIfAbsent("terminal", Terminal)
                putIfAbsent("squareterminal", Terminal)
                putIfAbsent("image-broken", ImageBroken)
                putIfAbsent("imagebroken", ImageBroken)
                putIfAbsent("imageoff", ImageBroken)
                putIfAbsent("brokenimage", ImageBroken)
            }
        }

        fun fromRaw(raw: String): HIconName? = byRaw[raw]
        fun resolve(query: String): HIconName? = byAlias[query.trim().lowercase()]
    }
}
