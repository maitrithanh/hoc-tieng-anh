<?php

namespace App\Filament\Resources\Courses;

use App\Filament\Resources\Courses\Pages\ManageCourses;
use App\Models\Course;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Table;
use Illuminate\Support\Facades\DB;

/** Quản lý khóa học: ẩn/hiện và bật/tắt. Nội dung bài học nhập từ catalog (`courses:import`) nên không sửa ở đây. */
class CourseResource extends Resource
{
    protected static ?string $model = Course::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedAcademicCap;

    protected static bool $hasTitleCaseModelLabel = false;

    protected static ?string $modelLabel = 'khóa học';

    protected static ?string $pluralModelLabel = 'Khóa học';

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title')->label('Khóa học')->searchable()->description(fn (Course $c) => $c->description, position: 'below')->wrap(),
                TextColumn::make('slug')->label('Mã')->badge(),
                TextColumn::make('levels_count')->label('Cấp độ')->state(fn (Course $c) => DB::table('course_levels')->where('course_id', $c->id)->count()),
                TextColumn::make('lessons_count')->label('Bài học')->state(fn (Course $c) => DB::table('lessons')->where('course_id', $c->id)->count()),
                ToggleColumn::make('is_visible')->label('Hiển thị')->tooltip('Tắt = ẩn khỏi trang chọn khóa, vẫn vào được bằng link.'),
                ToggleColumn::make('is_enabled')->label('Hoạt động')->tooltip('Tắt = vô hiệu hóa: người học không vào được khóa.'),
            ]);
    }

    public static function canCreate(): bool { return false; }

    public static function canViewAny(): bool { return true; }

    public static function canEdit($record): bool { return true; }

    public static function canDelete($record): bool { return false; }

    public static function getPages(): array
    {
        return ['index' => ManageCourses::route('/')];
    }
}
